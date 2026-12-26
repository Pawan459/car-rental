'use client';

import { SearchForm } from '@/components';
import { motion } from 'framer-motion';

export const SearchSection = () => {
	return (
		<section className="py-8 md:py-12 relative -mt-16 md:-mt-24">
			<div className="container mx-auto px-4">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8"
				>
					<h2 className="text-xl md:text-2xl font-semibold mb-6 text-center text-gray-800">
						When do you need a car?
					</h2>

					<SearchForm />
				</motion.div>
			</div>
		</section>
	);
};
