'use client';

import { ArrowRight } from 'lucide-react';
import { AvailableCar } from '@/types';
import { Button, Card, CardContent, CardFooter } from '@/components';
import { motion } from 'framer-motion';
import { formatPrice } from '@/lib/utils';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { getImageMapper } from '@/assets';

interface CarCardProps {
	car: AvailableCar;
	startDate: string;
	endDate: string;
}

export const CarCard = ({ car, startDate, endDate }: CarCardProps) => {
	const router = useRouter();

	const handleBookNow = () => {
		router.push(`/bookings/create/${car.id}?start=${startDate}&end=${endDate}`);
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
			whileHover={{ y: -5 }}
		>
			<Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
				<div className="h-48 overflow-hidden relative group">
					<Image
						src={getImageMapper(car)}
						alt={car.model}
						width={600}
						height={400}
						className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
					/>
				</div>

				<CardContent className="pt-4 flex-grow">
					<div className="flex justify-between items-start">
						<div>
							<h3 className="text-lg font-semibold">{car.brand}</h3>
							<p className="text-sm text-gray-500">{car.model}</p>
						</div>
						<div className="text-right">
							<p className="text-xl font-bold text-blue-600">
								{formatPrice(car.totalPrice)}
							</p>
							<p className="text-sm text-gray-500">
								{formatPrice(car.averageDailyPrice)}/day avg
							</p>
						</div>
					</div>
				</CardContent>

				<CardFooter className="pt-0 mt-auto">
					<Button
						onClick={handleBookNow}
						className="w-full bg-blue-600 hover:bg-blue-700 text-white cursor-pointer group"
					>
						Book Now
						<ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
					</Button>
				</CardFooter>
			</Card>
		</motion.div>
	);
};
