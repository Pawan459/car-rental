import { Car } from 'lucide-react';
import { PRODUCT_DESCRIPTION, PRODUCT_NAME } from '@/constants';
import React from 'react';
import Link from 'next/link';

export function Footer() {
	return (
		<footer className="bg-gray-800 text-white py-12">
			<div className="container mx-auto px-4 flex flex-col md:flex-row justify-between gap-8">
				<div>
					<div className="flex items-center space-x-2 mb-4">
						<Car className="h-6 w-6 text-blue-400" />
						<span className="text-xl font-bold">{PRODUCT_NAME}</span>
					</div>
					<p className="text-gray-400">{PRODUCT_DESCRIPTION}</p>
				</div>

				<ul className="space-y-2">
					<li>
						<Link
							href="/"
							className="text-gray-400 hover:text-white transition-colors"
						>
							Home
						</Link>
					</li>
					<li>
						<Link
							href="/bookings"
							className="text-gray-400 hover:text-white transition-colors"
						>
							My Bookings
						</Link>
					</li>
				</ul>
			</div>
		</footer>
	);
}
