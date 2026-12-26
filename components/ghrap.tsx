"use client";

import React, { useState } from "react";
import MortgageCalculator from "./MortgageCalculator";
import AmortizationSchedule from "./AmortizationSchedule";

export default function MortgageDashboard() {
  // Shared state between calculator and amortization
  const [price, setPrice] = useState(350000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(3);
  const [interestRate, setInterestRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  const [loanType, setLoanType] = useState("Conv");

  return (
    <section id="mortgage-calculator" className="w-full bg-white py-12 md:py-16 scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
<style jsx>{`
  ::-webkit-scrollbar { width: 14px; height: 14px; }
  ::-webkit-scrollbar-track { background: #ffffff; border-radius: 8px; }
  ::-webkit-scrollbar-thumb { background: #1D87A1; border-radius: 8px; border: 3px solid #ffffff; }
  * { scrollbar-width: thick; scrollbar-color: #1D87A1 #ffffff; }
`}</style>
        {/* Calculator Card */}
        <div className="custom-scrollbar max-w-5xl mx-auto mb-8" style={{ height: '800px', overflowY: 'auto' }}>
          <MortgageCalculator
            price={price}
            setPrice={setPrice}
            downPaymentPercent={downPaymentPercent}
            setDownPaymentPercent={setDownPaymentPercent}
            interestRate={interestRate}
            setInterestRate={setInterestRate}
            term={term}
            setTerm={setTerm}
            loanType={loanType}
            setLoanType={setLoanType}
          />
          <AmortizationSchedule
            price={price}
            downPaymentPercent={downPaymentPercent}
            interestRate={interestRate}
            term={term}
            loanType={loanType}
          />
        </div>

        {/* Amortization Schedule Card */}
        <div className="max-w-5xl mx-auto">
          
        </div>
      </div>
    </section>
  );
}