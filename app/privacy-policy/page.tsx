import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>1. Information We Collect</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <h3 className="font-semibold">Personal Information</h3>
            <p>
              When you create an account or place an order, we collect:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Name and contact information (phone number, email address)</li>
              <li>Shipping and billing addresses</li>
              <li>Payment information (processed securely through Razorpay)</li>
              <li>Order history and preferences</li>
            </ul>

            <h3 className="font-semibold mt-4">Device Information</h3>
            <p>
              For repair services, we collect:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Device make, model, and serial number</li>
              <li>Description of issues and repair history</li>
              <li>Any diagnostic information obtained during repairs</li>
            </ul>

            <h3 className="font-semibold mt-4">Automatic Information</h3>
            <p>
              We automatically collect:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>IP address and browser type</li>
              <li>Device identifiers and operating system</li>
              <li>Pages visited and time spent on site</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>2. How We Use Your Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Process and fulfill your orders</li>
              <li>Provide repair services and communicate repair status</li>
              <li>Send order confirmations and shipping notifications</li>
              <li>Process payments and prevent fraud</li>
              <li>Respond to customer service requests</li>
              <li>Send promotional emails (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>3. Information Sharing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              We do not sell or rent your personal information to third parties. We may share your 
              information with:
            </p>
            
            <h3 className="font-semibold">Service Providers</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Payment processors (Razorpay) to process transactions</li>
              <li>Shipping companies to deliver your orders</li>
              <li>Cloud hosting providers for data storage</li>
              <li>Analytics services to improve our website</li>
            </ul>

            <h3 className="font-semibold mt-4">Legal Requirements</h3>
            <p>
              We may disclose your information if required by law, court order, or government request, 
              or to protect our rights, property, or safety.
            </p>

            <h3 className="font-semibold mt-4">Business Transfers</h3>
            <p>
              If we are involved in a merger, acquisition, or sale of assets, your information may be 
              transferred as part of that transaction.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>4. Data Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              We implement appropriate technical and organizational measures to protect your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>SSL encryption for data transmission</li>
              <li>Secure payment processing through PCI-DSS compliant providers</li>
              <li>Regular security audits and updates</li>
              <li>Access controls and authentication requirements</li>
              <li>Employee training on data protection</li>
            </ul>
            <p className="mt-4">
              However, no method of transmission over the internet is 100% secure. While we strive to 
              protect your information, we cannot guarantee absolute security.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>5. Data Retention</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              We retain your personal information for as long as necessary to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Provide our services and fulfill transactions</li>
              <li>Comply with legal obligations (e.g., tax records)</li>
              <li>Resolve disputes and enforce our agreements</li>
              <li>Maintain repair service warranties</li>
            </ul>
            <p className="mt-4">
              You may request deletion of your account at any time, subject to legal retention requirements.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>6. Your Rights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Access:</strong> Request a copy of your personal information</li>
              <li><strong>Correction:</strong> Update or correct inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your account and data</li>
              <li><strong>Opt-out:</strong> Unsubscribe from marketing emails</li>
              <li><strong>Data Portability:</strong> Request your data in a portable format</li>
              <li><strong>Object:</strong> Object to certain data processing activities</li>
            </ul>
            <p className="mt-4">
              To exercise these rights, please contact us at privacy@yourcompany.com
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>7. Cookies & Tracking</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              We use cookies and similar technologies to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Keep you signed in</li>
              <li>Remember your preferences</li>
              <li>Understand how you use our website</li>
              <li>Show relevant advertisements</li>
            </ul>
            <p className="mt-4">
              You can control cookies through your browser settings. Note that disabling cookies may 
              affect website functionality.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>8. Third-Party Links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Our website may contain links to third-party websites. We are not responsible for the 
              privacy practices of these external sites. We encourage you to read their privacy policies.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>9. Children's Privacy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Our services are not directed to children under 18. We do not knowingly collect personal 
              information from children. If you believe we have collected information from a child, 
              please contact us immediately.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>10. International Data Transfers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Your information may be transferred to and processed in countries outside of India. 
              We ensure appropriate safeguards are in place to protect your information in accordance 
              with this Privacy Policy.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>11. Changes to This Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              We may update this Privacy Policy from time to time. We will notify you of significant 
              changes by posting the new policy on our website and updating the "Last Updated" date.
            </p>
            <p>
              Your continued use of our services after changes are posted constitutes acceptance of 
              the updated policy.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>12. Contact Us</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              If you have questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Email: privacy@yourcompany.com</li>
              <li>Phone: +91 XXX XXX XXXX</li>
              <li>Address: [Your Business Address]</li>
            </ul>
          </CardContent>
        </Card>

        <p className="text-sm text-muted-foreground mt-8">
          Last Updated: November 4, 2025
        </p>
      </div>

      <Footer />
    </main>
  )
}
