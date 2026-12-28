'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calculator, CreditCard, DollarSign, Percent, Calendar, ChevronRight, Check } from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { financingInfo } from '@/lib/config';

export function FinancingCalculator() {
  const [vehiclePrice, setVehiclePrice] = useState(250000);
  const [downPayment, setDownPayment] = useState(50000);
  const [tradeIn, setTradeIn] = useState(0);
  const [interestRate, setInterestRate] = useState(4.99);
  const [loanTerm, setLoanTerm] = useState(60);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalCost, setTotalCost] = useState(0);

  useEffect(() => {
    const principal = vehiclePrice - downPayment - tradeIn;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm;

    if (principal > 0 && monthlyRate > 0) {
      const payment =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
        (Math.pow(1 + monthlyRate, numPayments) - 1);
      const total = payment * numPayments;
      const interest = total - principal;

      setMonthlyPayment(Math.round(payment));
      setTotalInterest(Math.round(interest));
      setTotalCost(Math.round(total + downPayment + tradeIn));
    } else {
      setMonthlyPayment(Math.round(principal / numPayments));
      setTotalInterest(0);
      setTotalCost(vehiclePrice);
    }
  }, [vehiclePrice, downPayment, tradeIn, interestRate, loanTerm]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Section background="gradient" spacing="xl">
      <Container>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3"
          >
            {financingInfo.subtitle}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4"
          >
            {financingInfo.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-chrome-400 max-w-2xl mx-auto"
          >
            {financingInfo.description}
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Calculator Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card variant="glass" padding="lg">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-accent-600 flex items-center justify-center shadow-glow-red">
                  <Calculator className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Payment Calculator</h3>
                  <p className="text-chrome-400 text-sm">Estimate your monthly payment</p>
                </div>
              </div>

              <div className="space-y-8">
                {/* Vehicle Price */}
                <div>
                  <label className="flex items-center justify-between text-white text-sm mb-3">
                    <span className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-accent-500" />
                      Vehicle Price
                    </span>
                    <span className="font-bold text-lg">{formatCurrency(vehiclePrice)}</span>
                  </label>
                  <input
                    type="range"
                    min="50000"
                    max="750000"
                    step="5000"
                    value={vehiclePrice}
                    onChange={(e) => setVehiclePrice(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-chrome-500 mt-2">
                    <span>$50,000</span>
                    <span>$750,000</span>
                  </div>
                </div>

                {/* Down Payment */}
                <div>
                  <label className="flex items-center justify-between text-white text-sm mb-3">
                    <span className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-accent-500" />
                      Down Payment
                    </span>
                    <span className="font-bold text-lg">{formatCurrency(downPayment)}</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max={vehiclePrice * 0.5}
                    step="5000"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-chrome-500 mt-2">
                    <span>$0</span>
                    <span>{formatCurrency(vehiclePrice * 0.5)}</span>
                  </div>
                </div>

                {/* Trade-In Value */}
                <div>
                  <label className="flex items-center justify-between text-white text-sm mb-3">
                    <span className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-accent-500" />
                      Trade-In Value
                    </span>
                    <span className="font-bold text-lg">{formatCurrency(tradeIn)}</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="200000"
                    step="5000"
                    value={tradeIn}
                    onChange={(e) => setTradeIn(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-chrome-500 mt-2">
                    <span>$0</span>
                    <span>$200,000</span>
                  </div>
                </div>

                {/* Interest Rate */}
                <div>
                  <label className="flex items-center justify-between text-white text-sm mb-3">
                    <span className="flex items-center gap-2">
                      <Percent className="w-4 h-4 text-accent-500" />
                      Interest Rate (APR)
                    </span>
                    <span className="font-bold text-lg">{interestRate.toFixed(2)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="15"
                    step="0.25"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-chrome-500 mt-2">
                    <span>0%</span>
                    <span>15%</span>
                  </div>
                </div>

                {/* Loan Term */}
                <div>
                  <label className="flex items-center justify-between text-white text-sm mb-3">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent-500" />
                      Loan Term
                    </span>
                    <span className="font-bold text-lg">{loanTerm} months</span>
                  </label>
                  <div className="flex gap-2">
                    {[24, 36, 48, 60, 72, 84].map((term) => (
                      <button
                        key={term}
                        onClick={() => setLoanTerm(term)}
                        className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                          loanTerm === term
                            ? 'bg-accent-600 text-white shadow-glow-red'
                            : 'bg-primary-800 text-chrome-400 hover:bg-primary-700 hover:text-white'
                        }`}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card variant="premium" padding="lg" className="text-center mb-8">
              <p className="text-chrome-400 text-sm uppercase tracking-wider mb-2">
                Estimated Monthly Payment
              </p>
              <div className="text-5xl md:text-6xl font-display font-bold text-white mb-2">
                {formatCurrency(monthlyPayment)}
                <span className="text-xl text-chrome-500 font-normal">/mo</span>
              </div>
              <p className="text-chrome-500 text-sm mb-8">for {loanTerm} months</p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-primary-900/50 rounded-xl border border-chrome-800/30">
                  <p className="text-xs text-chrome-500 mb-1 uppercase tracking-wider">Principal</p>
                  <p className="font-bold text-white text-lg">
                    {formatCurrency(vehiclePrice - downPayment - tradeIn)}
                  </p>
                </div>
                <div className="p-4 bg-primary-900/50 rounded-xl border border-chrome-800/30">
                  <p className="text-xs text-chrome-500 mb-1 uppercase tracking-wider">Interest</p>
                  <p className="font-bold text-white text-lg">
                    {formatCurrency(totalInterest)}
                  </p>
                </div>
                <div className="p-4 bg-primary-900/50 rounded-xl border border-chrome-800/30">
                  <p className="text-xs text-chrome-500 mb-1 uppercase tracking-wider">Total</p>
                  <p className="font-bold text-white text-lg">
                    {formatCurrency(totalCost)}
                  </p>
                </div>
              </div>

              <p className="text-sm text-chrome-500 mb-6">
                *Estimates for informational purposes only. Actual rates may vary.
              </p>

              <Link href="/financing">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  rightIcon={<ChevronRight className="w-5 h-5" />}
                >
                  Get Pre-Approved Today
                </Button>
              </Link>
            </Card>

            {/* Credit Tiers */}
            <div className="grid grid-cols-2 gap-4">
              {financingInfo.creditTiers.map((tier) => (
                <Card
                  key={tier.tier}
                  variant="glass"
                  padding="sm"
                >
                  <p className="text-white font-bold">{tier.tier}</p>
                  <p className="text-chrome-500 text-xs">Score: {tier.score}</p>
                  <p className="text-accent-500 font-semibold text-sm mt-1">
                    {tier.rate}
                  </p>
                </Card>
              ))}
            </div>

            {/* Benefits */}
            <div className="mt-8">
              <h4 className="text-white font-bold mb-4">Financing Benefits</h4>
              <div className="grid grid-cols-2 gap-3">
                {financingInfo.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2 text-sm text-chrome-400">
                    <Check className="w-4 h-4 text-accent-500 flex-shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
