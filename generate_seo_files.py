import json
import os

def generate_sitemap():
    # Base URL of the website
    base_url = "https://indialegaldesk.in"

    # Read the services data to extract all dynamic routes
    services_path = os.path.join('src', 'data', 'servicesData.js')
    
    # We will just parse the slug names from the python file we wrote earlier or read schema.txt
    # Alternatively, just read from schema.txt again
    with open('schema.txt', 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    slugs = []
    for line in lines:
        line = line.strip()
        if line.endswith('Page') or line.endswith('Portal') or line.endswith('Module') or line.endswith('Engine') or line.endswith('Generator'):
            service_name = line.replace(' Page', '').replace(' Portal', '').replace(' Module', '').replace(' Engine', '').replace(' Generator', '').strip()
            slug = ''.join(c if c.isalnum() else '-' for c in service_name.lower()).strip('-')
            slugs.append(slug)
    
    # Start building the XML
    xml = []
    xml.append('<?xml version="1.0" encoding="UTF-8"?>')
    xml.append('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')
    
    # Homepage
    xml.append('  <url>')
    xml.append(f'    <loc>{base_url}/</loc>')
    xml.append('    <changefreq>weekly</changefreq>')
    xml.append('    <priority>1.0</priority>')
    xml.append('  </url>')
    
    # Dynamic Pages
    for slug in slugs:
        xml.append('  <url>')
        xml.append(f'    <loc>{base_url}/{slug}</loc>')
        xml.append('    <changefreq>monthly</changefreq>')
        xml.append('    <priority>0.8</priority>')
        xml.append('  </url>')
        
    xml.append('</urlset>')
    
    # Write sitemap.xml to public directory
    os.makedirs('public', exist_ok=True)
    with open('public/sitemap.xml', 'w', encoding='utf-8') as f:
        f.write('\n'.join(xml))
        
    # Write robots.txt
    robots = f"""User-agent: *
Allow: /

Sitemap: {base_url}/sitemap.xml
"""
    with open('public/robots.txt', 'w', encoding='utf-8') as f:
        f.write(robots)
        
    print("Successfully generated sitemap.xml and robots.txt in public directory.")

if __name__ == '__main__':
    generate_sitemap()
