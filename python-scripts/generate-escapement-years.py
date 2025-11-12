import pandas as pd
import matplotlib.pyplot as plt
import os

# Load CSV (local path or remote URL)
# Local
df = pd.read_csv("../data/Escapement_location_linked.csv")

# OR remote
# url = "https://cn.dataone.org/cn/v2/resolve/urn:uuid:4f6b553f-21e3-4240-b816-d493a1c2701d"
# df = pd.read_csv(url)

# Ensure sampleYear is numeric
df['sampleYear'] = pd.to_numeric(df['sampleYear'], errors='coerce')

# Drop rows without year
df = df.dropna(subset=['sampleYear'])

# Create decade start and end labels
df['decade_start'] = (df['sampleYear'] // 10) * 10
df['decade_label'] = df['decade_start'].astype(int).astype(str) + "-" + (df['decade_start'] + 9).astype(str)

# Make output folder
output_dir = "escapement-charts_by_location"
os.makedirs(output_dir, exist_ok=True)

for location, group in df.groupby('LocationID'):
    # ---- Decade summary ----
    decade_counts = group.groupby('decade_label').size()

    # ---- Annual counts for 2010–2019 ----
    subset_2010s = group[(group['sampleYear'] >= 2010) & (group['sampleYear'] <= 2019)]
    year_counts = subset_2010s.groupby('sampleYear').size()

    # ---- Plot both ----
    fig, axes = plt.subplots(1, 2, figsize=(12, 5), gridspec_kw={'width_ratios': [2, 1]})

    # Decade summary
    decade_counts.plot(kind='bar', ax=axes[0], color="#1f77b4", edgecolor="black")
    axes[0].set_title(f"Decade Sampling - {location}")
    axes[0].set_xlabel("Decade")
    axes[0].set_ylabel("Samples")
    axes[0].tick_params(axis="x", rotation=45)

    # Year breakdown for 2010s
    if not year_counts.empty:
        year_counts.plot(kind='bar', ax=axes[1], color="#ff7f0e", edgecolor="black")
        axes[1].set_title("2010–2019 (Yearly)")
        axes[1].set_xlabel("Year")
        axes[1].set_ylabel("Samples")
        axes[1].tick_params(axis="x", rotation=45)
    else:
        axes[1].text(0.5, 0.5, "No data 2010–2019", ha="center", va="center")
        axes[1].set_axis_off()

    plt.tight_layout()
    safe_name = location.replace(" ", "_").replace("/", "-")
    plt.savefig(os.path.join(output_dir, f"{safe_name}.png"))
    plt.close()

print("Charts generated")
