import pandas as pd
import os
import xml.etree.ElementTree as ET

# Load CSV
df = pd.read_csv("../data/Escapement_location_linked.csv")

# Ensure sampleYear is numeric
df['sampleYear'] = pd.to_numeric(df['sampleYear'], errors='coerce')
df = df.dropna(subset=['sampleYear'])

# Compute decade label
df['decade_start'] = (df['sampleYear'] // 10) * 10
df['decade_label'] = df['decade_start'].astype(int).astype(str) + "-" + (df['decade_start'] + 9).astype(str)

# Output folder
output_dir = "escapement_locations_xml_by_decade"
os.makedirs(output_dir, exist_ok=True)

# Group by decade
for decade, group in df.groupby('decade_label'):
    decade_elem = ET.Element("decade", name=decade)

    # Get unique locations and coordinates
    for _, row in group.drop_duplicates(subset=['LocationID']).iterrows():
        loc_elem = ET.SubElement(decade_elem, "location")

        name_elem = ET.SubElement(loc_elem, "name")
        name_elem.text = str(row['LocationID'])

        if "Latitude" in df.columns and "Longitude" in df.columns:
            lat_elem = ET.SubElement(loc_elem, "latitude")
            lat_elem.text = str(row['Latitude'])

            lon_elem = ET.SubElement(loc_elem, "longitude")
            lon_elem.text = str(row['Longitude'])

    # Write XML
    tree = ET.ElementTree(decade_elem)
    safe_decade = decade.replace("-", "_")
    xml_path = os.path.join(output_dir, f"{safe_decade}.xml")
    tree.write(xml_path, encoding="utf-8", xml_declaration=True)

    print(f"Saved {xml_path}")
