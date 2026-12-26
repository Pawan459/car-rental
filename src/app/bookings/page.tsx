'use client';

import { getImageMapper } from '@/assets';
import {
	Button,
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components';
import { useAuth } from '@/context';
import { useToast } from '@/hooks';
import { formatPrice, getBookingStatus, getRentalDays } from '@/lib/utils';
import { ApiService } from '@/services';
import { BookingData } from '@/types';
import { format } from 'date-fns';
import { Car, Calendar, Clock, CreditCard } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const MyBookings = () => {
	const [bookings, setBookings] = useState<BookingData[]>([]);
	const router = useRouter();
	const [loading, setLoading] = useState(true);
	const { toast } = useToast();
	const { token, isLoading, logout } = useAuth();

	useEffect(() => {
		if (isLoading) return; // the token has not been read from localStorage yet
		if (!token) {
			router.push('/auth/login');
			return;
		}
		ApiService.myBookings(token)
			.then(setBookings)
			.catch((error) => {
				if (error.message === 'Invalid token') {
					logout();
				} else {
					toast({
						title: 'Could not load your bookings',
						description: error.message,
						variant: 'destructive',
					});
				}
			})
			.finally(() => setLoading(false));
	}, [isLoading, logout, router, toast, token]);

	if (loading) {
		return (
			<div className="flex-1 flex items-center justify-center py-24">
				<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
			</div>
		);
	}

	return (
		<div className="flex-1 container mx-auto px-4 py-8">
			<div className="mb-8">
				<h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
				<p className="text-gray-600 mt-2">
					View and manage your car rental bookings
				</p>
			</div>

			{bookings.length === 0 ? (
				<div className="text-center py-12">
					<div className="bg-gray-100 p-6 rounded-full inline-block mb-4">
						<Car className="h-12 w-12 text-gray-400" />
					</div>
					<h2 className="text-xl font-medium text-gray-900 mb-2">
						No bookings yet
					</h2>
					<p className="text-gray-600 mb-6 max-w-md mx-auto">
						You haven&apos;t made any car bookings yet. Start exploring our
						available cars and plan your next trip!
					</p>
					<Button asChild>
						<Link href="/">Find a car</Link>
					</Button>
				</div>
			) : (
				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{bookings.map((booking) => (
						<Card key={booking.id} className="overflow-hidden">
							<div className="h-48 bg-gray-200 relative">
								<Image
									src={getImageMapper(booking.car)}
									alt={booking.car.model}
									width={600}
									height={400}
									className="w-full h-full object-cover"
								/>
								<div className="absolute top-2 right-2 bg-white px-3 py-1 rounded-full text-sm font-medium">
									{getBookingStatus(booking.startDate, booking.endDate)}
								</div>
							</div>

							<CardHeader>
								<CardTitle>{booking.car.brand}</CardTitle>
								<CardDescription>{booking.car.model}</CardDescription>
							</CardHeader>

							<CardContent>
								<div className="space-y-3">
									<div className="flex items-center text-sm">
										<Calendar className="h-4 w-4 mr-2 text-gray-500" />
										<span>
											{format(booking.startDate, 'MMM d, yyyy')} -{' '}
											{format(booking.endDate, 'MMM d, yyyy')}
										</span>
									</div>
									<div className="flex items-center text-sm">
										<Clock className="h-4 w-4 mr-2 text-gray-500" />
										<span>
											{getRentalDays(booking.startDate, booking.endDate)}{' '}
											days
										</span>
									</div>
									<div className="flex items-center text-sm">
										<CreditCard className="h-4 w-4 mr-2 text-gray-500" />
										<span>Total price: {formatPrice(booking.totalPrice)}</span>
									</div>
								</div>
							</CardContent>

						</Card>
					))}
				</div>
			)}
		</div>
	);
};

export default MyBookings;
