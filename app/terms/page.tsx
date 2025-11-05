import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>1. Introduction</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Welcome to our Computer Repair Services & E-commerce Platform. By accessing or using our website, 
              you agree to be bound by these Terms and Conditions.
            </p>
            <p>
              These terms apply to all visitors, users, and others who access or use our services.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>2. Product Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              We strive to provide accurate product information, including descriptions, pricing, and availability. 
              However, we do not warrant that product descriptions or other content is accurate, complete, or error-free.
            </p>
            <p>
              Prices are subject to change without notice. We reserve the right to modify or discontinue products 
              at any time without liability.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>3. Orders & Payment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              By placing an order, you agree to provide current, complete, and accurate purchase information.
            </p>
            <p>
              We accept payment through Razorpay (UPI, Credit/Debit Cards, Net Banking, Wallets) and Cash on Delivery. 
              All payments are processed securely.
            </p>
            <p>
              We reserve the right to refuse or cancel any order for reasons including but not limited to: 
              product availability, errors in product or pricing information, or suspected fraudulent transactions.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>4. Shipping & Delivery</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Shipping costs are calculated based on product weight, dimensions, and delivery location. 
              Orders over ₹5,000 qualify for free shipping.
            </p>
            <p>
              Delivery times are estimates and may vary. We are not responsible for delays caused by 
              shipping carriers or circumstances beyond our control.
            </p>
            <p>
              It is your responsibility to provide accurate shipping information. We are not liable for 
              orders delivered to incorrect addresses provided by the customer.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>5. Returns & Refunds</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              We offer returns within 7 days of delivery for products that are defective, damaged, or 
              not as described.
            </p>
            <p>
              To be eligible for a return, items must be unused, in original packaging, and with all tags attached.
            </p>
            <p>
              Refunds will be processed within 7-10 business days after we receive and inspect the returned item.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>6. Repair Services</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              Our repair services come with a 30-day warranty on parts and labor for the specific repair performed.
            </p>
            <p>
              We are not responsible for data loss. It is your responsibility to back up your data before 
              submitting devices for repair.
            </p>
            <p>
              Repair estimates are provided free of charge. Actual costs may vary based on the condition 
              of the device and parts availability.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>7. User Accounts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              You are responsible for maintaining the confidentiality of your account credentials and for 
              all activities that occur under your account.
            </p>
            <p>
              You agree to immediately notify us of any unauthorized use of your account.
            </p>
            <p>
              We reserve the right to suspend or terminate accounts that violate these terms.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>8. Intellectual Property</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              All content on this website, including text, graphics, logos, images, and software, is our 
              property or licensed to us and protected by copyright and trademark laws.
            </p>
            <p>
              You may not reproduce, distribute, or create derivative works from our content without 
              explicit written permission.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>9. Limitation of Liability</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, 
              special, consequential, or punitive damages arising from your use of our services.
            </p>
            <p>
              Our total liability shall not exceed the amount paid by you for the product or service in question.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>10. Governing Law</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India.
            </p>
            <p>
              Any disputes arising from these terms shall be subject to the exclusive jurisdiction of 
              the courts in [Your City], India.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>11. Changes to Terms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              We reserve the right to update these Terms at any time. Changes will be effective immediately 
              upon posting to the website.
            </p>
            <p>
              Your continued use of our services after changes are posted constitutes acceptance of the 
              modified terms.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>12. Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              If you have any questions about these Terms & Conditions, please contact us:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Email: support@yourcompany.com</li>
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
