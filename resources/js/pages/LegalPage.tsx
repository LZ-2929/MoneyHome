import { motion } from 'motion/react';
import { Scale, Shield, Lock, FileText, AlertCircle, CheckCircle, Building2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

export function LegalPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#DA291C]/10 border border-[#DA291C]/20 backdrop-blur-sm mb-8">
              <Scale className="w-4 h-4 text-[#DA291C]" />
              <span className="text-sm text-[#DA291C] font-medium">Legal Information</span>
            </div>
            
            <h1 className="text-6xl lg:text-7xl text-black mb-6">
              Legal &
              <span className="block text-[#DA291C]">
                Compliance
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our commitment to transparency, regulatory compliance, and protecting your rights
            </p>
            <p className="text-sm text-gray-500 mt-4">Last updated: November 24, 2025</p>
          </motion.div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="terms" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white p-2 rounded-2xl mb-12 border border-gray-200">
              <TabsTrigger value="terms" className="rounded-xl text-black data-[state=active]:bg-[#DA291C]/10 data-[state=active]:text-[#DA291C]">
                Terms of Service
              </TabsTrigger>
              <TabsTrigger value="privacy" className="rounded-xl text-black data-[state=active]:bg-[#DA291C]/10 data-[state=active]:text-[#DA291C]">
                Privacy Policy
              </TabsTrigger>
              <TabsTrigger value="regulatory" className="rounded-xl text-black data-[state=active]:bg-[#DA291C]/10 data-[state=active]:text-[#DA291C]">
                Regulatory
              </TabsTrigger>
            </TabsList>

            {/* Terms of Service Tab */}
            <TabsContent value="terms">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 rounded-3xl p-10 space-y-8 shadow-md"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center border border-[#DA291C]/20">
                    <FileText className="w-7 h-7 text-[#DA291C]" />
                  </div>
                  <div>
                    <h2 className="text-3xl text-black">Terms of Service</h2>
                    <p className="text-gray-600">Please read these terms carefully</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">1. Introduction</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Welcome to Money Home Servicing Pte Ltd. These Terms of Service govern your use of our money transfer and currency exchange services. By using our services, you agree to these Terms and our Privacy Policy.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">2. Account Registration</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">To use our services, you must:</p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#DA291C] flex-shrink-0 mt-0.5" />
                      <span>Be at least 18 years old and legally capable of entering contracts</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#DA291C] flex-shrink-0 mt-0.5" />
                      <span>Provide accurate and complete information</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#DA291C] flex-shrink-0 mt-0.5" />
                      <span>Maintain the security of your account credentials</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">3. Our Services</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We provide money transfer and currency exchange services as an intermediary. Service availability may vary by destination and is subject to change.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">4. Fees and Exchange Rates</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Fees vary based on transfer amount, destination, and payment method. All fees and exchange rates will be clearly disclosed before transaction confirmation.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">5. Regulatory Compliance</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We hold a Standard Payment Institution license from MAS and comply with all applicable AML/CFT laws. You must provide requested documentation for compliance purposes.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">6. Prohibited Activities</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">You may not use our services to:</p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <span>Engage in illegal activities or money laundering</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <span>Commit fraud or provide false information</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                      <span>Violate sanctions or export control laws</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">7. Limitation of Liability</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Our total liability shall not exceed the fees paid for the specific transaction. We are not liable for indirect or consequential damages to the maximum extent permitted by law.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">8. Dispute Resolution</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Contact our support team first for any disputes. Unresolved matters are governed by Singapore law and subject to Singapore court jurisdiction.
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <p className="text-gray-700">
                    <span className="text-black font-semibold">Questions?</span> Contact us at admin@moneyhomeexc.com or +(65) 6748 6004
                  </p>
                </div>
              </motion.div>
            </TabsContent>

            {/* Privacy Policy Tab */}
            <TabsContent value="privacy">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 rounded-3xl p-10 space-y-8 shadow-md"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center border border-[#DA291C]/20">
                    <Lock className="w-7 h-7 text-[#DA291C]" />
                  </div>
                  <div>
                    <h2 className="text-3xl text-black">Privacy Policy</h2>
                    <p className="text-gray-600">How we protect your information</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">1. Information We Collect</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">We collect:</p>
                  <ul className="space-y-2 text-gray-700 ml-6">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-[#DA291C] rounded-full mt-2 flex-shrink-0" />
                      <span><span className="text-black font-semibold">Personal Information:</span> Name, date of birth, contact details</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-[#DA291C] rounded-full mt-2 flex-shrink-0" />
                      <span><span className="text-black font-semibold">Identification:</span> Government-issued ID documents</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-[#DA291C] rounded-full mt-2 flex-shrink-0" />
                      <span><span className="text-black font-semibold">Financial Data:</span> Bank details, transaction history</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-[#DA291C] rounded-full mt-2 flex-shrink-0" />
                      <span><span className="text-black font-semibold">Technical Data:</span> IP address, device information</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">2. How We Use Your Information</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">We use your data to:</p>
                  <ul className="space-y-2 text-gray-700 ml-6">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-1" />
                      <span>Process transactions and verify identity</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-1" />
                      <span>Comply with regulatory requirements</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-1" />
                      <span>Prevent fraud and money laundering</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-1" />
                      <span>Improve our services</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">3. Information Sharing</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    We share information only with service providers (banks, payment processors) and regulatory authorities as required by law. We do not sell your personal information to third parties.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">4. Data Security</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">We protect your data with:</p>
                  <ul className="space-y-2 text-gray-700 ml-6">
                    <li className="flex items-start gap-3">
                      <Shield className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-1" />
                      <span>256-bit SSL encryption</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Shield className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-1" />
                      <span>Multi-factor authentication</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Shield className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-1" />
                      <span>Regular security audits</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">5. Your Rights (PDPA)</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Under Singapore's Personal Data Protection Act, you have the right to access your personal data, request correction of inaccurate data, and withdraw consent for certain uses.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">6. Data Retention</h3>
                  <p className="text-gray-700 leading-relaxed">
                    We retain transaction records for at least 5 years as required by MAS regulations. Other data is retained as long as necessary for service provision.
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <p className="text-gray-700">
                    <span className="text-black font-semibold">Questions?</span> Contact us at admin@moneyhomeexc.com or +(65) 6748 6004
                  </p>
                </div>
              </motion.div>
            </TabsContent>

            {/* Regulatory Tab */}
            <TabsContent value="regulatory">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 rounded-3xl p-10 space-y-8 shadow-md"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 bg-[#DA291C]/10 rounded-2xl flex items-center justify-center border border-[#DA291C]/20">
                    <Building2 className="w-7 h-7 text-[#DA291C]" />
                  </div>
                  <div>
                    <h2 className="text-3xl text-black">Regulatory Framework</h2>
                    <p className="text-gray-600">Licensed and compliant operations</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">1. Our License</h3>
                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">License Type</p>
                        <p className="text-black text-lg">Standard Payment Institution</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Regulator</p>
                        <p className="text-black text-lg">Monetary Authority of Singapore (MAS)</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Regulated Activities</p>
                        <p className="text-black text-lg">Cross-border money transfer, Currency exchange</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Status</p>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-[#DA291C] rounded-full" />
                          <span className="text-[#DA291C] text-lg">Active & Compliant</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">2. Compliance Framework</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                      <h4 className="text-lg text-black mb-3 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-[#DA291C]" />
                        Anti-Money Laundering (AML)
                      </h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-0.5" />
                          <span>Customer due diligence</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-0.5" />
                          <span>Transaction monitoring</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-0.5" />
                          <span>Suspicious activity reporting</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                      <h4 className="text-lg text-black mb-3 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-[#DA291C]" />
                        Counter-Terrorism Financing
                      </h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-0.5" />
                          <span>Sanctions screening</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-0.5" />
                          <span>Enhanced due diligence</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-[#DA291C] flex-shrink-0 mt-0.5" />
                          <span>Law enforcement cooperation</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl text-black mb-4">3. Your Responsibilities</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    To help us maintain compliance, you must provide accurate information, complete verification when requested, explain transaction purposes truthfully, and report suspicious activity.
                  </p>
                </div>

                <div className="bg-[#DA291C]/10 border border-[#DA291C]/20 rounded-2xl p-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-[#DA291C] flex-shrink-0" />
                    <div>
                      <h4 className="text-lg text-black mb-2">Verify Our License</h4>
                      <p className="text-gray-700 mb-3">
                        You can verify our Standard Payment Institution license on the MAS website. Search for "Money Home Servicing Pte Ltd" in the Financial Institutions Directory.
                      </p>
                      <a 
                        href="https://eservices.mas.gov.sg/fid" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#DA291C] hover:text-[#8F0202] transition-colors text-sm"
                      >
                        <span>Verify on MAS Website</span>
                        <span>→</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <p className="text-gray-700">
                    <span className="text-black font-semibold">Questions?</span> Contact us at admin@moneyhomeexc.com or +(65) 6748 6004
                  </p>
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
