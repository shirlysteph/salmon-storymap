var config = {
  // style: 'mapbox://styles/mapbox/streets-v12',
  // leave commented to use Mapbox Standard Style
  accessToken:
    "pk.eyJ1Ijoic2hpcmx5c3RlcGhlbiIsImEiOiJjbWVteXE4ZTAweTJuMm1vaG9scmVmdWp1In0.EA9rRAUsep-7tXRHmq_mYA",
  showMarkers: false,
  markerColor: "#3FB1CE",
  //projection: 'equirectangular',
  //Read more about available projections here
  //https://docs.mapbox.com/mapbox-gl-js/example/projections/
  inset: true,
  insetOptions: {
    markerColor: "orange",
  },
  insetPosition: "bottom-right",
  theme: "dark",
  use3dTerrain: false, //set true for enabling 3D maps.
  auto: false,
  title: "The Declining Size and Age of Salmon in Alaskan Waters",
  subtitle: `A Geospatial Narrative Using SASAP Data for the Bristol Bay Region`,
  // byline: "Contributed by a I.M. Amapper",
  footer:
    'Created using <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> template.',
  chapters: [
    {
      id: "cover-intro",
      alignment: "center",
      hidden: false,
      // title:
      //   "Shrinking Salmon: What Bristol Bay Tells Us About a Changing Ocean",
      // image: "./assets/bristol-bay.jpg",

      description: `
  <div class="cover-overlay">
    <div class="cover-text">
      <p style="font-size:1.28em; line-height:1.75; margin-bottom:1.4em; font-family:'Montserrat', sans-serif;">
        Long-term observations across Alaska show a decline in the 
        <strong>size</strong> and <strong>age</strong> of returning salmon. These patterns are not isolated to a single species 
        or river system; they appear across large spatial and temporal scales.
      </p>

      <p style="font-size:1.28em; line-height:1.75; margin-bottom:1.4em; font-family:'Montserrat', sans-serif;">
        Investigating these trends requires an integrated evidence base. Harvest records, 
        escapement counts, ASL (age, sex, length) samples, run reconstructions, and environmental 
        datasets are typically maintained by different agencies and collected with varying 
        methods across decades. When kept separate, these data provide only a partial view of 
        salmon population dynamics.
      </p>

      <p style="font-size:1.28em; line-height:1.75; margin-bottom:1.4em; font-family:'Montserrat', sans-serif;">
        By aligning and synthesizing these heterogeneous datasets, previously obscured 
        patterns become detectable. Complex processes can now also be communicated through clear, data-driven visual narratives. 
      </p>

    </div>
  </div>
`,
      location: {
        center: [-160, 60], // same or any neutral start position
        zoom: 3,
        pitch: 0,
        bearing: 0,
      },
      // mapAnimation: "flyTo",
      mapAnimation: "none",
      rotateAnimation: false,
      onChapterEnter: [],
      onChapterExit: [],
    },
    {
      id: "sasap-regions-chapter",
      alignment: "left",
      hidden: false,
      title: "SASAP Regions",
      image: "./assets/SASAP-logo.jpg",
      description: `<p>
          SASAP regions refer to the geographical and socio-ecological regions defined in the 
          <strong>State of Alaska’s Salmon and People (SASAP)</strong> project to organize and 
          standardize salmon data across Alaska based on ecological, cultural, and management boundaries. 
          These regions act as data aggregation units for:
        </p>

        <ul>
          <li>Subsistence harvest statistics</li>
          <li>Commercial catch</li>
          <li>Escapement data</li>
          <li>ASL (age, sex, length) sampling</li>
          <li>Salmon runs and productivity</li>
          <li>Climate and habitat information</li>
        </ul><br>
        <strong>Dataset Source:</strong> <a href="https://knb.ecoinformatics.org/view/doi:10.5063/QV3JZW" target="_blank">doi:10.5063/QV3JZW</a>`,
      //   "This chapter shows all geographic regions defined in the dataset doi:10.5063/QV3JZW, displayed as bounding boxes on the map.",
      // description: `Age, sex, and length (ASL) data are collected from thousands of Chinook <i>Oncorhynchus tshawytscha</i>, summer
      //     chum <i>O. keta</i>, fall chum <i>O. keta</i>, sockeye <i>O. nerka</i> and coho salmon <i>O. kisutch</i> in the Arctic-Yukon-Kuskokwim
      //     (AYK) Region every year.<br><br>
      //     ASL data are obtained from commercial and subsistence harvests, as well as escapement and test fishery projects.<br><br>
      //     The regions highlighted on this map indicate all the geographic regions where the Alaska Department of Fish and Game conduct salmon sampling and reporting in the AYK Region.<br><br>
      //     <strong>Dataset Source:</strong> <a href="https://knb.ecoinformatics.org/view/doi:10.5063/QV3JZW" target="_blank">doi:10.5063/QV3JZW</a>`,
      location: {
        // center: [-160, 60], // rough center of Alaska
        // zoom: 4,
        // pitch: 0,
        // bearing: 0,
      },
      mapAnimation: "flyTo",
      rotateAnimation: false,
      dataoneDOI: "doi:10.5063/QV3JZW",
    },
    {
      id: "bristol-bay-chapter",
      alignment: "left",
      hidden: false,
      title: "Bristol Bay, Alaska",
      image: "./assets/bristol-bay-sockeye.jpg",
      description: `The Bristol Bay watershed in southwestern Alaska supports the largest sockeye salmon fishery in the world. The watershed supports production 
        of all five species of Pacific salmon found in North America: sockeye, coho, Chinook, chum, and pink.<br>
        <i>Image courtesy: Jason Ching</i>`,
      location: {
        // center: [-157.5, 58.9],
        // zoom: 6,
        // pitch: 0,
        // bearing: 0,
      },
      mapAnimation: "flyTo",
      rotateAnimation: false,
      dataoneDOI: "doi:10.5063/QV3JZW",

      onChapterEnter: [],
      onChapterExit: [],
    },
    {
      id: "survey-sites-chapter",
      alignment: "right",
      hidden: false,
      title: "ADFG's Sockeye Salmon Survey Sites in Bristol Bay",
      image: "./assets/adfg-geographicRegions.jpg",
      description: `These points indicate sampling points along the main river systems of Bristol Bay covered by Alaska Department of Fish and Game. Data collected at 
        these points were use to construct sockeye salmon brood tables (run reconstructions) from 1955-2016.<br>
         <strong>Dataset Source:</strong> <a href="https://knb.ecoinformatics.org/view/doi:10.5063/K35S22" target="_blank">doi:10.5063/K35S22</a>
         `,
      location: {
        // center: [-157, 58],
        // zoom: 8.5,
        // pitch: 0,
        // bearing: 0,
      },
      mapAnimation: "flyTo",
      rotateAnimation: false,
      // callback: "", // edited by Shirly
      dataoneDOI: "doi:10.5063/K35S22",
      onChapterEnter: [],
      onChapterExit: [],
    },
    {
      id: "salmon-length-trends",
      alignment: "right",
      hidden: false,
      title:
        "Observing trends in Sockeye Salmon Size in Bristol Bay from 2010-2016",
      image: "./assets/salmon-run.jpg",
      description: `
      Select a salmon species to view its average size trends.<br><br>
      <label for="species">Species: </label>
      <select id="species">
        <option value="">Select</option>
        <option value="chum">Chum</option>
        <option value="chinook">Chinook</option>
        <option value="sockeye">Sockeye</option>
        <option value="coho">Coho</option>
        <option value="pink">Pink</option>
      </select><br>
         <strong>Dataset Source:</strong> <a href="https://knb.ecoinformatics.org/view/doi:10.5063/K35S22" target="_blank">doi:10.5063/K35S22</a>
    `,
      location: {
        // center: [-157, 58],
        // zoom: 8.5,
        // pitch: 0,
        // bearing: 0,
      },
      mapAnimation: "flyTo",
      rotateAnimation: true,
      dataoneDOI: "doi:10.5063/K35S22",
      onChapterEnter: [],
      onChapterExit: [],
    },
    {
      id: "escapement-monitored-regions-comparison-chapter",
      alignment: "left",
      hidden: false,
      title:
        "River Systems where Pacific Salmon Escapement Goals were set by ADFG",
      // image: "./assets/dual-dataset.jpg",
      description: `
        <div class="legend">
          <div><span class="legend-color" style="background:#1f77b4;"></span> 2001 - 2009 (<a href="https://knb.ecoinformatics.org/view/doi:10.5063/639N5V" target="_blank">doi:10.5063/639N5V</a>)</div>
          <div><span class="legend-color" style="background:#ff7f0e;"></span> 2007 - 2015 (<a href="https://knb.ecoinformatics.org/view/doi:10.5063/BR8QMX" target="_blank">doi:10.5063/BR8QMX</a>)</div>
        </div>
      `,
      location: {
        // center: [-157.5, 60],
        // zoom: 4,
        // pitch: 0,
        // bearing: 0,
      },
      mapAnimation: "flyTo",
      rotateAnimation: false,
      datasets: [
        { doi: "doi:10.5063/639N5V", color: "#1f77b4", time: "2001 to 2009" }, // blue
        { doi: "doi:10.5063/BR8QMX", color: "#ff7f0e", time: "2007 to 2015" }, // orange
      ],
    },
    // {
    //   id: "dataset-28061R-chapter",
    //   alignment: "left",
    //   hidden: false,
    //   title: "Geographic Regions from Dataset doi:10.5063/28061R",
    //   // image: "./assets/dataset-28061R.jpg",
    //   description: `
    //     This chapter displays all unique geographic regions defined in
    //     <a href="https://doi.org/10.5063/28061R" target="_blank">dataset doi:10.5063/28061R</a>.<br>
    //     Duplicate regions in the metadata have been removed.
    //   `,
    //   location: {
    //     center: [-157.5, 60], // rough Alaska center
    //     zoom: 4,
    //     pitch: 0,
    //     bearing: 0,
    //   },
    //   mapAnimation: "flyTo",
    //   rotateAnimation: false,
    //   dataoneDOI: "doi:10.5063/28061R",
    // },
    {
      id: "decade-chapter",
      alignment: "left",
      hidden: false,
      title: "Escapement Locations by Decade",
      description: `
        <p>Locations where daily salmon escapement counts were captured from 1922-2017.<br>
        Select a decade to view escapement locations.</p>
        <select id="decadeDropdown">
          <option value="1920_1929">1920–1929</option>
          <option value="1930_1939">1930–1939</option>
          <option value="1940_1949">1940–1949</option>
          <option value="1950_1959">1950–1959</option>
          <option value="1960_1969">1960–1969</option>
          <option value="1970_1979">1970–1979</option>
          <option value="1980_1989">1980–1989</option>
          <option value="1990_1999">1990–1999</option>
          <option value="2000_2009">2000–2009</option>
          <option value="2010_2019">2010–2019</option>
          <option value="2020_2029">2020–2029</option>
        </select><br>
         <strong>Dataset Source:</strong> <a href="https://knb.ecoinformatics.org/view/doi:10.5063/28061R" target="_blank">doi:10.5063/28061R</a>
      `,
      location: {
        // center: [-157.5, 60], // Alaska
        // zoom: 4,
        // pitch: 0,
        // bearing: 0,
      },
      mapAnimation: "flyTo",
      rotateAnimation: false,
    },
  ],
};
