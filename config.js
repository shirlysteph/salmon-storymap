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
  subtitle: "A narrative using data compiled for the Bristol Bay region",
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
      <p>
      The size and age of salmon returning to Alaska rivers is generally declining across species. 
      Understanding why requires more than a single dataset or perspective. It demands finding, connecting, 
      and piecing together information scattered across agencies, decades, and regions.
      </p>

      <p>
      Making these data findable and aligned transforms a tangle of disconnected records into a clear picture 
      of change. With integrated datasets, long-term patterns emerge. With synthesis, hidden trends become visible. 
      And with visualization, anyone can explore how Alaska’s salmon, and the communities that depend on them, are being transformed.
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
      description:
        "These points indicate sockeye salmon sampling points covered by ADFG’s <a href='https://knb.ecoinformatics.org/view/doi:10.5063/QV3JZW' target='_blank'>Sockeye salmon brood tables, Bristol Bay, Alaska, 1955-2016</a> dataset. <br>  <br> Annual estimates of the total run (commercial catch plus escapement), and samples of ages collected from these sample points were used to construct brood tables, also called run reconstructions, or the number of recruits per age class. These data are useful for salmon biologists to understand salmon productivity and salmon life histories. ",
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
        "Observing declines in Sockeye salmon size, Bristol Bay, Alaska, 1955-2016",
      image: "./assets/salmon-run.jpg",
      description: `
      Select a salmon species to view its average size trends in Bristol Bay.<br><br>
      <label for="species">Species: </label>
      <select id="species">
        <option value="">Select</option>
        <option value="chum">Chum</option>
        <option value="chinook">Chinook</option>
        <option value="sockeye">Sockeye</option>
        <option value="coho">Coho</option>
        <option value="pink">Pink</option>
      </select>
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
        "River Systems where Pacific Salmon Escapement Monitoring was conducted by ADFG",
      // image: "./assets/dual-dataset.jpg",
      description: `
        <p>Comparison of ADFG's escapement datasets for two years compiled in SASAP. Plot how many rivers had escapement monitoring in a given year</p>
        <div class="legend">
          <div><span class="legend-color" style="background:#1f77b4;"></span> Dataset A (doi:10.5063/639N5V)</div>
          <div><span class="legend-color" style="background:#ff7f0e;"></span> Dataset B (doi:10.5063/BR8QMX)</div>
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
        <p>Select a decade to view escapement locations.</p>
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
        </select>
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
