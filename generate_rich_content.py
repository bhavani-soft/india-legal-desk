import json
import os

def generate_rich_content():
    # Read the existing data
    # Instead of reading the js file (which has exports), we will just recreate it using the existing clusters
    # Since we previously used the script, let's re-run the logic but add the rich text payload.
    
    with open('schema.txt', 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    clusters = {}
    current_cluster = None
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        if line.startswith('A.') or line.startswith('B.') or line.startswith('C.') or line.startswith('D.') or line.startswith('E.') or line.startswith('F.'):
            current_cluster = line.split('.', 1)[1].strip()
            if current_cluster.endswith('Cluster'):
                current_cluster = current_cluster[:-7].strip()
            clusters[current_cluster] = []
        elif current_cluster and (line.endswith('Page') or line.endswith('Portal') or line.endswith('Module') or line.endswith('Engine') or line.endswith('Generator')):
            service_name = line.replace(' Page', '').replace(' Portal', '').replace(' Module', '').replace(' Engine', '').replace(' Generator', '').strip()
            slug = ''.join(c if c.isalnum() else '-' for c in service_name.lower()).strip('-')
            
            # Generate the massive rich HTML content
            rich_html = f"""
            <h2>What is {service_name}?</h2>
            <p><strong>{service_name}</strong> is a critical legal and compliance requirement for businesses operating in India. Under the latest regulations, obtaining {service_name} ensures your business remains fully compliant with government norms, enabling you to operate seamlessly without facing legal penalties or interruptions.</p>
            <p>Our expert team at India Legal Desk specializes in expediting this process, ensuring all documentation and filings are handled with 100% accuracy. We provide an end-to-end digital experience, eliminating the need for physical visits to government offices.</p>

            <h2>Eligibility Criteria</h2>
            <p>Understanding the eligibility criteria is the first step before applying. Below is the general applicability for <strong>{service_name}</strong>:</p>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Applicability / Threshold</th>
                        <th>Requirements</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Startups & Small Businesses</td>
                        <td>Voluntary or Mandatory based on turnover</td>
                        <td>Basic KYC and Business Proof</td>
                    </tr>
                    <tr>
                        <td>Medium to Large Enterprises</td>
                        <td>Mandatory Compliance</td>
                        <td>Detailed Financials and Director KYC</td>
                    </tr>
                    <tr>
                        <td>E-commerce & Online Sellers</td>
                        <td>Mandatory from Day 1</td>
                        <td>Platform specific requirements</td>
                    </tr>
                </tbody>
            </table>

            <h2>Documents Required</h2>
            <p>To ensure a smooth and rejection-free process, please keep the following documents ready before initiating your <strong>{service_name}</strong> application:</p>
            <ul>
                <li><strong>Identity Proof:</strong> PAN Card and Aadhaar Card of all directors/partners/proprietor.</li>
                <li><strong>Address Proof:</strong> Latest electricity bill, property tax receipt, or NOC from the landlord.</li>
                <li><strong>Business Proof:</strong> Certificate of Incorporation, Partnership Deed, or MSME Certificate.</li>
                <li><strong>Bank Details:</strong> Cancelled cheque or latest bank statement with active transactions.</li>
                <li><strong>Photographs:</strong> Passport-size photographs of the authorized signatories.</li>
            </ul>

            <h2>Penalties for Non-Compliance</h2>
            <p>Failure to comply with the regulations regarding <strong>{service_name}</strong> can attract severe penalties from the regulatory authorities. Common penalties include:</p>
            <ul>
                <li><strong>Late Fees:</strong> Daily compounding late fees for delayed filings or registrations.</li>
                <li><strong>Financial Penalties:</strong> Fines ranging from ₹10,000 up to 100% of the tax/due amount depending on the severity of the violation.</li>
                <li><strong>Legal Action:</strong> In extreme cases of fraud or willful evasion, directors may face prosecution or business bank account freezing.</li>
            </ul>

            <h2>Benefits of {service_name}</h2>
            <p>Obtaining and maintaining <strong>{service_name}</strong> offers numerous strategic advantages for your business:</p>
            <ul>
                <li><strong>Legal Protection:</strong> Shields your personal assets and ensures you operate within the bounds of Indian law.</li>
                <li><strong>Market Trust:</strong> Enhances credibility among clients, vendors, and investors who prefer working with compliant entities.</li>
                <li><strong>Financial Access:</strong> Makes it significantly easier to open current accounts, secure business loans, and attract venture capital.</li>
                <li><strong>Government Tenders:</strong> Mandatory requirement for participating in lucrative state and central government tenders.</li>
            </ul>
            """
            
            clusters[current_cluster].append({
                'id': slug,
                'title': service_name,
                'cluster': current_cluster,
                'description': f"Professional and fast {service_name} services by India Legal Desk. Fully online process with expert support.",
                'features': [
                    "Dedicated Expert Support",
                    "100% Online Process",
                    "Transparent Pricing",
                    "Fast Turnaround Time"
                ],
                'detailedContent': rich_html
            })

    services = []
    for cluster, items in clusters.items():
        services.extend(items)

    js_content = f"export const servicesData = {json.dumps(services, indent=2)};\n\n"
    js_content += f"export const clustersData = {json.dumps(list(clusters.keys()), indent=2)};\n"

    os.makedirs('src/data', exist_ok=True)
    with open('src/data/servicesData.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print("Successfully generated rich content for all services.")

if __name__ == '__main__':
    generate_rich_content()
