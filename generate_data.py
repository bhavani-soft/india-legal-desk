import re
import json

def parse_schema():
    with open('schema.txt', 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    clusters = {}
    current_cluster = None
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        # Match "A. Cluster Name Cluster"
        if re.match(r'^[A-Z]\.\s', line):
            current_cluster = line.split('.', 1)[1].strip()
            if current_cluster.endswith('Cluster'):
                current_cluster = current_cluster[:-7].strip()
            clusters[current_cluster] = []
        elif current_cluster and line.endswith('Page') or line.endswith('Portal') or line.endswith('Module') or line.endswith('Engine') or line.endswith('Generator'):
            service_name = line.replace(' Page', '').replace(' Portal', '').replace(' Module', '').replace(' Engine', '').replace(' Generator', '').strip()
            
            # Generate a slug
            slug = re.sub(r'[^a-z0-9]+', '-', service_name.lower()).strip('-')
            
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
                ]
            })

    # Flatten into an array and categorize
    services = []
    for cluster, items in clusters.items():
        services.extend(items)

    js_content = f"export const servicesData = {json.dumps(services, indent=2)};\n"
    js_content += f"\nexport const clustersData = {json.dumps(list(clusters.keys()), indent=2)};\n"

    import os
    os.makedirs('src/data', exist_ok=True)
    with open('src/data/servicesData.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print("Generated src/data/servicesData.js")

if __name__ == '__main__':
    parse_schema()
