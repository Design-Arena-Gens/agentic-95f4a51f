"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">BudgetApp</div>
        <nav className="space-x-4">
          <Link href="/dashboard" className="text-gray-600 hover:text-gray-800">
            Dashboard
          </Link>
          <Link href="/login" className="text-gray-600 hover:text-gray-800">
            Login
          </Link>
          <Button>Sign Up</Button>
        </nav>
      </header>

      <main className="flex-grow container mx-auto px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl font-bold text-gray-800">
            Take control of your finances
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            BudgetApp helps you track your spending, save money, and achieve
            your financial goals.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Get Started <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="mt-16 grid gap-8 md:grid-cols-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Track your spending</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                Easily categorize your transactions and see where your money is
                going.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Create budgets</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                Set monthly budgets for different categories and stay on track.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Visualize your data</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                See your financial data in beautiful charts and graphs.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </main>

      <footer className="container mx-auto px-6 py-4 text-center text-gray-600">
        &copy; 2025 BudgetApp. All rights reserved.
      </footer>
    </div>
  );
}