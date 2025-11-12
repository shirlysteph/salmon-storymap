import pandas as pd
import matplotlib.pyplot as plt
import os

import ssl
ssl._create_default_https_context = ssl._create_unverified_context

csv_url = "https://cn.dataone.org/cn/v2/resolve/urn:uuid:edffe088-ea07-4769-9165-a6a639fa5817"
df = pd.read_csv(csv_url)

# Filter based on Salmon species
df = df[df["Species"].str.lower() == "pink"]

# Extract year from sampleDate
df["year"] = pd.to_datetime(df["sampleDate"]).dt.year

# Compute average length per year per location & species
grouped = df.groupby(["Location", "Species", "year"])["Length"].mean().reset_index()

# Folder where charts will be saved
outdir = "./charts"
os.makedirs(outdir, exist_ok=True)

# Generate one chart per location & species
for (loc, species), g in grouped.groupby(["Location", "Species"]):
    plt.figure()
    plt.plot(g["year"], g["Length"], marker="o")
    plt.title(f"{loc} – {species} Salmon Avg Length")
    plt.xlabel("Year")
    plt.ylabel("Avg Length (cm)")
    plt.grid(True)

    # Clean filename: Location_Species.png
    fname = f"{loc}_{species}".replace(" ", "_").replace("/", "-") + ".png"
    plt.savefig(os.path.join(outdir, fname))
    plt.close()

print(f"Charts saved to {outdir}")
