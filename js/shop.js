
    // PRODUCT DATABASE 
    // Optional verified offer fields: compareAtPrice (regular price) and promotionLabel. Keep price as the customer pays.
    const productsData = [
        { id: "p1", pageUrl: "products/m600x-solar-kit.html", name: "M600X Solar Light Kit",
            category: ["Solar Kits","Solar Home Systems"],
            price: 1400,
            compareAtPrice: 1500,
            promotionLabel: "Limited Offer",
            stock: true, 
        mainImg: "images/M600X.jpeg",
        thumbnails: ["images/M600X-2.jpeg","images/M600X-3.jpg"], 
        description: "12W solar home system, 4 lamps, USB, 5200mAh battery.", 
        specs: ["12W Panel", "Main Lamp", "3 Secondary", "Torch", "USB Cable"],
        whatsappMsg: "M600X Solar Light Kit" },
       
        { id: "p2", pageUrl: "products/lumn-home-840.html", name: "Lumn Home 840",
            category: ["Solar Kits","Solar Home Systems"],
            price: 1500,
            stock: true, 
        mainImg: "images/Lumn Home 840.jpg", 
        thumbnails: ["images/Lumn Home 840-2.jpg","images/Lumn Home 840-3.png"],
        description: "LUMN Home 840lm is an off-grid solar lighting and power solution built for homes, shared spaces, and areas with limited or no grid electricity. Delivers four high-intensity LED bulbs, ensuring every corner stays bright. Built with MPPT solar charging, wireless switches, and pay-go compatibility, it offers modern energy solutions for off-grid communities.Up to 10 hours of lighting at full brightness Four 210-lumen LED lamps with 3 brightness settings 12W solar panel & 40Wh battery for efficient energy storage", 
        specs: ["Lumn Home Battery Hub 12Ah/40Wh", "LED Lamp 1W 210 Lm Output",
            "2M Extend Charging Cable for Lumn Home","5M Extend Cable for Lumn Home",
            "Wireless Switch for Lumn Home"], 
        whatsappMsg: "Lumn Home 840" },

        { id: "p3", pageUrl: "products/lumn-home-1230.html", name: "Lumn Home 1230",
        category: ["Solar Kits","Solar Home Systems"],
        price: 1600, 
        stock: true,
        mainImg: "images/Lumn Home 1230.jpg",
        thumbnails: ["images/Lumn Home 1230-2.jpg", "images/Lumn Home 1230-3.jpg"],
        description: "LUMN Home 1230lm  is a high-performance, off-grid solar home system designed to provide efficient multi-room lighting and device charging for large residential spaces, classrooms, and small business setups. Designed for large rooms, classrooms, or shared spaces. The system is easy to install, Bluetooth-enabled, and powered by a smart solar hub for uninterrupted lighting. 6-7 hours of runtime at full brightness. Three 410-lumen tube lights. MPPT solar charging for maximum efficiency. Durable LiFePO4 battery with 2000 cycles",
        specs: ["1 x Lumn Home Battery Hub 12Ah/40Wh", "3 x Lumn Home LED Tube 2W/410 Lumen", "2M Extend Charging Cable for Lumn Home", "5M Extend Cable for Lumn Home", "3 x Wireless Switch for Lumn Home"], 
        whatsappMsg: "Lumn Home 1230" },

        { id: "p4", pageUrl: "products/solar-barber-shop-06ah-starter-pack.html", name: "Solar Barber Shop 06Ah Starter Pack",
        category: ["Solar Kits", "Productive Use Equipments"],
        price: 3500,
        stock: true, 
        mainImg: "images/Solar barber kit.jpeg",
        thumbnails: ["images/barberkit.jpg"],
        description: "The Solar Barber Shop 06Ah Starter Pack is a specialized, all-in-one productive-use solar home system tailored for running a micro-enterprise barber shop in off-grid or unreliable grid settings. It belongs to the ovCamp™ Series and provides clean, plug-and-play 12V DC power specifically optimized for barbers and small businesses includes a 20W solar panel, 6Ah lithium battery Hub for energy storage, two cordless haircutters with accessories such as limit combs, a cleaning brush, and lubricating oil, two efficient LED tube lights and a multi-functional torch.",
        specs: ["Camp Battery Hub 06Ah","20Wp c-Si Standard Sized IEC Certified Solar Panel", "2 x Cordless Battery Powered Durable Professional Hair Clipper", "2 x LT4 LED Tube",  "Hand-Held Torch / Lantern / Remote Control w/ Li-Ion Battery"],
        whatsappMsg: "Solar Barber Shop 06Ah Starter Pack" },

        { id: "p5", pageUrl: "products/solar-speaker.html", name: "Solar speaker",
        category: ["Solar Kits", "Productive Use Equipments"],
        price: 7500, 
        stock: true,    
        mainImg: "images/solar-speaker.jpeg", 
        thumbnails: ["images/solar-speaker2.jpeg"], 
        description: "Reliable sound system for events such as road-show campaigns, weddings, churches, karaoke, USB/SD card functionalities, connectivity to Bluetooth devices, digital FM radio for local radio stations", 
        specs: ["Camp Battery Hub 18Ah", "80Wp c-Si Standard Sized IEC Certified Solar Panel",
            "Wireless Portable Bluetooth Karaoke Party Speaker ", "2 Wireless Micphone"], 
        whatsappMsg: "Solar speaker" },

        { id: "p6", pageUrl: "products/16inch-solar-fan.html", 
        name: "16inch Solar fan", 
        category: ["Solar Kits", "Solar Home Systems"], 
        price: 1750, stock: true, 
        mainImg: "images/16in Solar fan.jpeg", 
        thumbnails: ["images/solar-fan.jpg","images/solar-fan1.jpg"], 
        description: "The 16-Inch Built-in Battery Solar Stand Fan Pack comprises a 25W solar panel and 16-inch stand fan with built-in battery. This portable pack allows direct fan charging and boasts a noiseless, brushless motor for an elegant touch in homes and shops. With 4-speed levels, natural wind mode, and timer function, the fan provides flexible cooling options lasting up to 40 hours and includes LED lighting.",
        specs: ["16 Inch Solar Built-in Battery Desk Fan", "25Wp c-Si Standard Sized IEC Certified Solar Panel"], 
        whatsappMsg: "16inch Solar fan" },

        { id: "p7", pageUrl: "products/ritar-12v-200ah-deep-cycle-gel-battery.html", 
        name: "Ritar 12V 200Ah (Deep Cycle Gel Battery)", 
        category: "Batteries", "subcategory": "Gel batteries",
        price: 5000, 
        stock: false, 
        mainImg: "https://www.ritarpower.com/uploads/image/20251226/dg-series-lead-acid-batteries-bulk.webp",  
        description: "DG (Deep Cycle GEL) series is designed for frequent cyclic charge and discharge applications under extreme environments. By using strong grids, high-purity lead and patented Gel electrolyte, DG series offers excellent recovery after deep discharge under frequent cyclic discharge, and can deliver 400 cycles at 100% DOD. Suitable for solar, CATV, marine, RV and deep discharge UPS applications.", 
        specs: ["12V 200Ah", "Low Maintenance"], 
        whatsappMsg: "Ritar 12V 200Ah (Deep Cycle Gel Battery)" },

        { id: "p8", pageUrl: "products/srne-hybrid-inverter-5kw-hv.html", 
        name: "SRNE Hybrid Inverter 5kW HV", 
        category: "Inverters", subcategory: ["Hybrid Inverters", "Off-grid Inverters"],
        price: 6000,
        compareAtPrice: 6500, 
        stock: true, 
        mainImg: "images/5kw-hv-srne1.png", 
        thumbnails: ["images/5kw-hv-srne2.png", "images/5kw-hv-srne3.png"], 
        description: "Single-Phase Off-grid Solar Storage Inverter, Compatible with 48V storage batteries, Up to 6 units in parallel for 30kW, Time-slot function to save cost with peak-valley, Off-grid/without battery output mode, Aesthetically industrial design appearance, Support BMS communication", 
        specs: ["MODEL -- HYP4850S100-H", "Rated Output Power -- 5,000W", "Max. Output Power -- 10,000VA", "Rated Output Voltage -- 230Vac (L/N/PE, Single-Phase)",
            "Waveform -- Pure sine wave", "Battery Type -- Li-ion / Lead-acid / User-defined", "Rated Battery Voltage -- 48V", "Battery Voltage Range -- 40-60Vdc",
            "Max. Solar Charging Current -- 100A", "Max. Grid/Generator Charging Current -- 60A", "Max. Hybrid Charging Current -- 100A"], 
        whatsappMsg: "SRNE Hybrid Inverter 5kW HV" 
        },

        { id: "p9", pageUrl: "products/srne-hybrid-inverter-6kw-hv.html", 
        name: "SRNE Hybrid Inverter 6kW HV", 
        category: "Inverters", subcategory: ["Hybrid Inverters", "Off-grid Inverters"],
        price: 6500, 
        stock: true, 
        mainImg: "images/6kw-hv-srne1.png", 
        thumbnails: [], 
        description: "Single-Phase Off-grid Solar Storage Inverter □ SRNE 15 years in PV industry, committed to independent R&D and production. □ Holds over 200 patents in energy storage, with unique industry- leading technologies. □ Chooses top-quality international components to deliver high-value products to customers. □ Upholds values of customer priority, proactivity, responsibility, and innovative breakthroughs. □ Advanced MPPT technology with up to 99.9% efficiency □ Up to 6 units in parallel for 36kW □ Time-slot function to save cost with peak-valley □ Off-grid/without battery output mode □ Aesthetically industrial design appearance □ Support BMS communication", 
        specs: ["Model -- HYP4860S100-H", "Rated Output Power -- 6,200W", "Max. Output Power -- 12,400VA", "Rated Output Voltage -- 230Vac (L/N/PE, Single-Phase)",
            "Rated AC Frequency -- 50/60Hz", "Pure sine wave", "Switch Time -- 10ms (typical)"],     
        whatsappMsg: "SRNE Hybrid Inverter 6kW HV"
        },

        {id: "p10", pageUrl: "products/2p-din-smart-voltage-and-current-protection-meter.html",
            name: "2p din Smart Voltage and Current protection Meter",
            category: "Protective Devices",
            price: 300,
            stock: true,
            mainImg: "images/smart-meter1.png",
            thumbnails: ["images/smart-meter2.png"],
            description: "Tuya WiFi 8in1 Power Meter 2P AC Energy Meter APP Control 170-270V/63A Voltage and Current Meter Electricity Meter Smart Life",
            specs: ["Support over-voltage, under-voltage, over-current, over-power, over-temperature, timer power failure protections setting, and screen hibernation setting"],
            whatsappMsg: "2p 63A smart voltage protector"
        },

        {id: "p11", pageUrl: "products/blue-carbon-100w-all-in-one-integrated-solar-street-light.html",
            name: "Blue Carbon 100w All In One Integrated Solar Street Light",
            category: ["Lights","Streetlights"], "subcategory": ["Solar Streetlights","All In One Solar Streetlights"],
            price: 2500,
            compareAtPrice: 3000,
            stock: true,
            mainImg: "images/bct-st-100w-1.png",
            thumbnails: ["images/bct-st-100w-2.png", "images/bct-st-100w-3.png", "images/bct-st-100w-4.png"],
            description: "Blue Carbon 100w All In One Integrated Solar Street Light Suitable For Commercial, Industrial and Residential Applications",
            specs: ["Model: BCT-OLF100W",
                "Solar Panel: 5V/100W mono",
                "Battery: 3.2V/200Ah LiFePO4 Battery",
                "LED: 8000lm Common 7W LED",
                "Bracket: Aluminum magnesium alloy",
                "Control Mode: Light sensor, intelligent control",
                "Lighting Time: All night lighting, can use remote controller to adjust the brightness and working mode",
                "Installation Height: 8-10m",
                "Application: Courtyards, communities, villas, scenic spots, parks, squares and areas without electricity"
            ],
            whatsappMsg: "Blue Carbon 100w All In One Integrated Solar Street Light"
        },

        {id: "p12", pageUrl: "products/srne-12kw-1ph-on.html",
            name: "SRNE 12kW (12000W) Single-phase Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 22000,
            compareAtPrice: 26000,
            stock: true,
            mainImg: "images/12kw-srne-1.png",
            thumbnails: ["images/12kw-srne-2.png", "images/12kw-srne-3.jpg"],
            description: "An industrial-grade, residential 12kW Single-Phase Low-Voltage Hybrid Solar Storage Inverter. It serves as the central brain for high-capacity, whole-home energy systems, seamlessly managing power inputs from solar panels, 48V battery banks, the utility grid, and backup generators",
            specs: [
                "Rated Output Power: 12,000W (12kW) continuous pure sine wave output",
                "Max Peak / Surge Power: 24,000VA (2x peak output for heavy motor and appliance starts)",
                "Nominal Battery Voltage: 48V DC (compatible with lead-acid and lithium-ion batteries)",
                "Hybrid / Max Charging Current: 200A total hybrid charge (up to 120A grid, 60A generator)",
                "MPPT Trackers: 2 independent MPPT solar charge controllers (99.9% tracking efficiency)",
                "Max PV Input / Voc: Supports up to 13,200W total PV array input with a max open-circuit voltage (Voc) of 500V + 500V DC",
                "AC Output Voltage: Default EU 230V single-phase (200–240V settable)",
                "Parallel Expansion: Supports parallel operation of 1 to 6 units (including three-phase routing options)",
                "Enclosure / Protection: IP65 dust- and water-resistant rating for outdoor or indoor installation",
                "Communication: RS485, CAN, USB, Wi-Fi, and dry contacts"
            ],
            whatsappMsg: "SRNE 12kW (12000W) Three-phase Hybrid Solar Inverter"
            
        },

        {id: "p13", pageUrl: "products/srne-16kwh-lit.html",
            name: "SRNE 16kWh Lithium Battery (51.2V 314Ah)",
            category: "Batteries", "subcategory": "Lithium Batteries",
            price: 26000,
            compareAtPrice: 30000,
            stock: true,
            mainImg: "images/srne-16kwh-lit-1.jpg",
            thumbnails: ["images/srne-16kwh-lit-2.png", "images/srne-16kwh-lit-3.png"],
            description: "16kWh Lithium Ion Battery (51.2V 314Ah)",
            specs: ["Rated Voltage: 51.2V",
                "Rated Capacity: 314Ah",
                "Battery Energy: 16.07kWh",
                "Battery Type: LFP",
                "Cycle Lifespan: 6000 Cycles",
                "Max. Parallel Capacity: 1-16 units",
                "Dimension (mm): 837*380*253",
                "Communication: CAN/RS485/USB"
            ],
            whatsappMsg: "SRNE 16kWh Lithium Battery (SR-SE16B-Pro)"
        },

        {id: "p14", pageUrl: "products/tw-620w.html",
            name: "TW Solar 620W Bifacial panel",
            category: "Solar Panels", "subcategory": ["Bifacial", "Monocrystalline"],
            price: 1400,
            stock: true,
            mainImg: "images/tw-620w-2.png",
            thumbnails: ["images/tw-620w-3.png", "images/tw-620w-1.png"],
            description: "The TW Solar 620W Bifacial Solar Panel (commonly model TWMNH-66HD620W) is a high-efficiency photovoltaic module built with N-type TOPCon monocrystalline cells and a dual-glass design.",
            specs: ["Power Output: 620W",
                "Open Circuit Voltage (Voc): 48.30V",
                "Voltage at Pmax: 41.55V",
                "Efficiency: Up to 23.0%",
                "Cell Type: N-type TOPCon", 
                "Monocrystalline Half-Cell (132 cells)",
                "Dimensions: 2382 x 1134 x 30 mm",
                "Weight: 32.5 kg",
            ],
            whatsappMsg: "TW Solar 620W Bifacial panel"
        },

        {id: "p15", pageUrl: "products/RTG12-200-or.html",
            name: "Restar 12V 200Ah Gel Battery",
            category: "Batteries", "subcategory": "Gel batteries",
            price: 4000,
            stock: true,
            mainImg: "images/res12-200-g1.png",
            description: "12V 200Ah Restar Gel Battery, orange top",
            specs: [
                "Cells Per unit: 6",
                "Voltage (V): 12",
                "Capacity (Ah): 200Ah@10hr.rate to 1.80V pet @25C",
                "Weight: Approx. 62kg",
                "Max. Charging Current: 50A",
                "Max. Discharging Current: 1200A (5s)",
            ],
            whatsappMsg: "Restar 12V 200Ah Gel Battery orange"
        },

        {id: "p16", pageUrl: "products/RTG12-200-b.html",
            name: "Restar 12V 200Ah Gel Battery",
            category: "Batteries", "subcategory": "Gel batteries",
            price: 3600,
            stock: true,
            mainImg: "images/res12-200-bg1.png",
            description: "12V 200Ah Restar Gel Battery, orange top",
            specs: [
                "Cells Per unit: 6",
                "Voltage (V): 12",
                "Capacity (Ah): 200Ah@10hr.rate to 1.80V pet @25C",
                "Weight: Approx. 62kg",
                "Max. Charging Current: 50A",
                "Max. Discharging Current: 1200A (5s)",
            ],
            whatsappMsg: "Restar 12V 200Ah Gel Battery orange"
        },

        {id: "p17", pageUrl: "products/restar-1kw-off.html",
            name: "Restar 1kW Off-grid Inverter",
            category: "Inverters", "subcategory": ["Off-grid Inverters","Hybrid Inverters"],
            price: 2600,
            stock: true,
            mainImg: "images/restar-1kw-off.png",
            description: "1kW pure sine wave off-grid inverter with built-in MPPT solar charge controller",
            specs: [
                "Rated Power: 1000VA/1000W",
                "Rated Input Voltage: 12VDC",
                "Input Voltage Range: 10.5~16VDC",
                "Battery Voltage: 12VDC",
                "Battery Voltage Range:10.5~16VDC",
                "AC Output: 230VAC, 50/60Hz, 1Φ",
                "AC Input: 230VAC, 50/60Hz, 1Φ",
                "DC Output: 13.5VDC",
                "AC Output: 230VAC, 50/60Hz, 1Φ",
                "Maximum AC Charging Current: 40A",
                "Rated Power: 600W",
                "Max. Solar Voltage (VOC): 150VDC",
                "MPPT Voltage range: 20 ~ 150VDC",
                "Maximum Solar Charging Current: 40A"
            ],
            whatsappMsg: "Restar 1kW Off-grid Inverter"
        },

        {id: "p18", pageUrl: "products/RT-ES1.5KW-24.html",
            name: "Restar 1.5kW Off-grid Inverter",
            category: "Inverters", "subcategory": ["Off-grid Inverters","Hybrid Inverters"],
            price: 3000,
            stock: true,
            mainImg: "images/restar-1kw-off.png",
            description: "1.5kW pure sine wave off-grid inverter with built-in MPPT solar charge controller",
            specs: [
                "Rated Power: 1500VA/1500W",
                "Rated Input Voltage: 24VDC",
                "Input Voltage Range: 21~32VDC",
                "Battery Voltage: 24VDC",
                "Battery Voltage Range:21~32VDC",
                "AC Output: 230VAC, 50/60Hz, 6.5A, 1Φ",
                "AC Charger Mode:",
                "AC Input: 230VAC, 50/60Hz,8.82A, 1Φ",
                "DC Output: 27VDC",
                "AC Output: 230VAC, 50/60Hz, 6.5A, 1Φ",
                "Maximum AC Charging Current: 40A",
                "Solar Charger Mode:",
                "Rated Power: 1200W",
                "Max Solar Voltage (VOC): 150VDC",
                "MPPT Voltage range: 30 – 150VDC",
                "Maximum Solar Charging Current: 40A"
            ],
            whatsappMsg: "Restar 1.5kW Off-grid Inverter"
        },

        {id: "p19", pageUrl: "products/RTES2.0KW-12.html",
            name: "Restar 2.0kVA Off-grid Inverter",
            category: "Inverters", "subcategory": ["Off-grid Inverters","Hybrid Inverters"],
            price: 4000,
            stock: true,
            mainImg: "images/restar-1kw-off.png",
            description: "2.0kVA pure sine wave off-grid inverter with built-in MPPT solar charge controller",
            specs: [
                "Inverter Mode:",
                "Rated Power:2000VA/1600W",
                "DC Input:12VDC ,133.3A",
                "AC Output:230VAC,50/60Hz,8.7A,1Φ",
                "AC Charger Mode:",
                "AC Input:230VAC,50/60Hz,11.8A,1Φ",
                "DC Output: 13.5VDC,",
                "AC Output: 230VAC,50/60Hz,8.7A,1Φ",
                "Maximum AC Charging Current:60A",
                "Solar Charger Mode:",
                "Rated Power:2000W",
                "Nominal operating voltage:240VDC",
                "Max. Solar Voltage(VOC):400VDC",
                "MPPT Voltage range:30~400VDC",
                "Maximum Solar Charging Current:80A"
            ],
            whatsappMsg: "Restar 2.0kva Off-grid Inverter"
        },

        {id: "p20", pageUrl: "products/RTES3.2KW-24.html",
            name: "Restar 3.2kW Off-grid Inverter",
            category: "Inverters", "subcategory": ["Off-grid Inverters","Hybrid Inverters"],
            price: 4500,
            stock: true,
            mainImg: "images/restar-1kw-off.png",
            description: "3.2kW pure sine wave off-grid inverter with built-in MPPT solar charge controller",
            specs: [
                "Inverter Mode:",
                "Rated Power: 3200VA/3000W",
                "DC Input: 24VDC, 125A",
                "AC Output: 230VAC, 50/60Hz, 13.9A, 1Φ",
                "AC Charger Mode:",
                "AC Input: 230VAC, 50/60Hz, 20.2A, 1Φ",
                "DC Output: 27VDC,",
                "AC Output: 230VAC, 50/60Hz, 13.9A, 1Φ",
                "Maximum AC Charging Current:60A",
                "Solar Charger Mode:",
                "Rated Power: 3000W",
                "Nominal operating voltage: 240VDC",
                "Max. Solar Voltage (VOC): 400VDC",
                "MPPT Voltage range: 30 ~ 400VDC",
                "Maximum Solar Charging Current:80A"
            ],
            whatsappMsg: "Huawei SUN2000-3K-LB0 single-phase hybrid solar inverter"
        },

        {id: "p21", pageUrl: "products/RTHY4.2KW-24P1-II.html",
            name: "Restar 4.2kW Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "Off-grid Inverters"],
            price: 5500,
            stock: true,
            mainImg: "images/restar4k.png",
            description: "4.2kW pure sine wave hybrid inverter with built-in MPPT solar charge controller",
            specs: [
                "PV INPUT:",
                "Nominal operating voltage:240Vdc",
                "Vmax PV:500Vdc",
                "PV input voltage range:60-450Vdc",
                "Imax PV:18A",
                "Full load MPPT range:240~450Vdc",
                "Maximum PV Input power:6200W",
                "Maximum Solar Charging Current:120A",
                "GRID/AC OUTPUT:",
                "Nominal Output Voltage:220/230/240Vac",
                "Feed-in Grid Voltage Range:195~253Vac",
                "Feed-in Grid Frequency Range:50±1Hz",
                "Nominal Output Current:18.2A",
                "Power Factor Range:>0.99",
                "Maximum Conversion Efficiency(DC/AC):97%",
                "Nominal Operating Frequency:50/60Hz",
                "TWO LOAD OUTPUT POWER:",
                "Full Load:4200W",
                "Maximum Main Load:4200W",
                "Maximum Second Load:1400W",
                "Main Load Cut Off Voltage:26Vdc",
                "Main Load Return Voltage:27Vdc",
                "AC INPUT:",
                "Nominal operating voltage:230Vac",
                "Maximum input current:30A",
                "Nominal operating frequency:50/60Hz",
                "Surge power:8400VA",
                "Maximum AC Charging Current:100A",
                "BATTERY:",
                "Battery voltage :24Vdc"
            ],
            whatsappMsg: "Restar 4.2kW Hybrid Inverter"
        },

        {id: "p22", pageUrl: "products/SUN2000-3K-LB0.html",
            name: "Huawei SUN2000-3K-LB0 single-phase hybrid solar inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 9600,
            stock: true,
            mainImg: "images/huawei.png",
            description: "Huawei SUN2000-3K-LB0 single-phase hybrid solar inverter and smart energy controller designed for residential photovoltaic (PV) and battery storage systems",
            specs: [
                "Max. efficiency: 97.8%",
                "Recommended max. PV power: 4,500 Wp",
                "Max. input voltage: 600 V",
                "Start-up voltage: 50V",
                "MPPT operating voltage range: 40–560 V",
                "Rated input voltage: 360V",
                "Max. input current per MPPT: 16A",
                "Max. short-circuit current: 20A",
                "Number of MPP trackers: 2",
                "Max. inputs per MPP tracker: 1",
                "Compatible battery: LUNA2000-5/10/15-S0, LUNA2000-7/14/21-S1",
            ],
            whatsappMsg: "Huawei SUN2000-3K-LB0 single-phase hybrid solar inverter"
        },

        {id: "p23", pageUrl: "products/GL48100.html",
            name: "Megatank 51.2V 100Ah Lithium Battery (GL48100)",
            category: "Batteries", "subcategory": "Lithium Batteries",
            price: 12000,
            stock: true,
            mainImg: "images/megatank-5kwh.png",
            thumbnails: ["images/mega-5kwh-1.png", "images/mega-5kwh.png"],
            description: "Megatank GL48100 is a 51.2V, 100Ah LiFePO4 (lithium iron phosphate) energy storage battery with a rated capacity of 5.12 kWh",
            specs: ["Rated voltage: 51.2V", 
                "Rated capacity [Ah]: 100Ah", 
                "Rated energy [kWh]: 5.12kWh", 
                "Max. charge current [A]: 100A", 
                "Max. discharge current [A]: 100A", 
                "Cycle life: >6000 cycles at 80% DOD", 
                "Operating temperature range: -20°C to 60°C", 
                "Communication interface: RS485, CAN bus"
            ],
            whatsappMsg: "Megatank GL48100 5kWh"
        },

        {id: "p24", pageUrl: "products/2kw-mega.html",
            name: "Megatank GM2000 Power Station",
            category: "Power Stations", "subcategory": "Portable Power Stations",
            price: 11000,
            stock: true,
            mainImg: "images/2kw-mega.png",
            thumbnails: ["images/2kw-mega-1.png","images/2kw-mega-2.png"],
            description: "The GM2000 Movable Energy Storage (ESS) Power Station is a portable power system that provides mobile backup and off-grid electricity.",
            specs: ["Battery chemistry: LiFePO4 cylindrical cell",
                "Rated capacity [Wh]: 2048Wh",
                "Battery cell life: 2000 cycles SOH > 80%",
                "Wide input voltage range :180-264Vac",
                "External DC charger：Support",
                "Wide frequency input range ：46-64Hz (AC Charging)",
                "PV charging ：Supports external PV charger",
                "AC outlet：South African, European, British, Universal, Chinese",
                "AC output waveform ：Pure sine-wave (Inverter Mode)",
                "USB-A output ：5V/2.1A × 2",
                "UPS feature：Yes",
                "Bidirectional inverter：Yes",
                "Emergency power backup：Yes",
                "Expansion battery pack: Supports expansion battery pack with 2048Wh capacity (total 4096Wh)",
                "Swappable battery module:Yes",
                "Weight:≈ 18kg",
                "Dimensions:400mm (L) × 250mm (W) × 290mm (H)"
            ],
            whatsappMsg: "Megatank GM2000 2kWh"
        },

        {id: "p25", pageUrl: "products/GIO-05T.html",
            name: "Megatank GIO-05T Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 13500,
            stock: true,
            mainImg: "images/GIO-05T.png",
            description: "A 5kVA, 230VAC single-phase transformer solar hybrid inverter with two MPPT trackers, WiFi and Bluetooth monitoring, smart generator input and rapid battery transfer.",
            specs: [],
            whatsappMsg: "Megatank GIO-05T 5kW Solar Hybrid Inverter"
        },

        {id: "p26", pageUrl: "products/jinko-620w.html",
            name: "620W Jinko Bifacial Solar Panel",
            category: "Solar Panels", "subcategory": ["Bifacial", "Monocrystalline"],
            price: 1800,
            stock: true,
            mainImg: "images/jinko-1.png",
            thumbnails: ["images/jinko-2.png","images/jinko-3.png"],
            description: "The Jinko Tiger Neo 620W bifacial solar panel features a dual-glass design that generates electricity from both sides of the panel.",
            specs: ["Cell Type: N- type Mono-crystalline",
                "Maximum Power - Pmax  [Wp]: 620W",
                "Maximum Power Voltage - Vmp  [V]: 40.74V",
                "Maximum Power Current - Imp  [A]: 15.22A",
                "Open Circuit Voltage - Voc  [V]: 49.08V",
                "Short Circuit Current - Isc  [A]: 16.08A",
                "Module Efficiency [%]: 22.95%", 
            ],
            whatsappMsg: "620W Jinko Bifacial Solar Panel"
        },

        {id: "p27", pageUrl: "products/jinko-625w.html",
            name: "625W Jinko Bifacial Solar Panel",
            category: "Solar Panels", "subcategory": ["Bifacial", "Monocrystalline"],
            price: 1800,
            stock: true,
            mainImg: "images/jinko-1.png",
            thumbnails: ["images/jinko-2.png","images/jinko-3.png"],
            description: "The Jinko Tiger Neo 625W bifacial solar panel features a dual-glass design that generates electricity from both sides of the panel.",
            specs: ["Cell Type: N- type Mono-crystalline",
                "Maximum Power - Pmax  [Wp]: 625W",
                "Maximum Power Voltage - Vmp  [V]: 46.10V",
                "Maximum Power Current - Imp  [A]: 13.56A",
                "Open Circuit Voltage - Voc  [V]: 55.72V",
                "Short Circuit Current - Isc  [A]: 14.27A",
                "Module Efficiency [%]: 23.0%", 
            ],
            whatsappMsg: "625W Jinko Bifacial Solar Panel"
        },
        
        {id: "p28", pageUrl: "products/jinko-630w.html",
            name: "630W Jinko Bifacial Solar Panel",
            category: "Solar Panels", "subcategory": ["Bifacial", "Monocrystalline"],
            price: 1800,
            stock: true,
            mainImg: "images/jinko-1.png",
            thumbnails: ["images/jinko-2.png","images/jinko-3.png"],
            description: "The Jinko Tiger Neo 630W bifacial solar panel features a dual-glass design that generates electricity from both sides of the panel.",
            specs: ["Cell Type: N- type Mono-crystalline",
                "Maximum Power - Pmax  [Wp]: 630W",
                "Maximum Power Voltage - Vmp  [V]: 41.02V",
                "Maximum Power Current - Imp  [A]: 15.36A",
                "Open Circuit Voltage - Voc  [V]: 49.48V",
                "Short Circuit Current - Isc  [A]: 16.20A",
                "Module Efficiency [%]: 23.0%"
            ],
            whatsappMsg: "630W Jinko Bifacial Solar Panel"
        },

        {id: "p29", pageUrl: "products/jinko-715w.html",
            name: "715W Jinko Bifacial Solar Panel",
            category: "Solar Panels", "subcategory": ["Bifacial", "Monocrystalline"],
            price: 2200,
            stock: true,
            mainImg: "images/jinko-1.png",
            thumbnails: ["images/jinko-2.png","images/jinko-3.png"],
            description: "The Jinko Tiger Neo 715W bifacial solar panel features a dual-glass design that generates electricity from both sides of the panel.",
            specs: ["Cell Type: N- type Mono-crystalline",
                "Maximum Power - Pmax  [Wp]: 715W",
                "Maximum Power Voltage - Vmp  [V]: 40.77V",
                "Maximum Power Current - Imp  [A]: 17.54A",
                "Open Circuit Voltage - Voc  [V]: 48.88V",
                "Short Circuit Current - Isc  [A]: 18.60A",
                "Module Efficiency [%]: 23.02%",
                "Dimensions:2384×1303×33 mm"
            ],
            whatsappMsg: "715W Jinko Bifacial Solar Panel"
        },

        {id: "p30", pageUrl: "products/jinko-720w.html",
            name: "720W Jinko Bifacial Solar Panel",
            category: "Solar Panels", "subcategory": ["Bifacial", "Monocrystalline"],
            price: 2300,
            stock: true,
            mainImg: "images/jinko-1.png",
            thumbnails: ["images/jinko-2.png","images/jinko-3.png"],
            description: "The Jinko Tiger Neo 720W bifacial solar panel features a dual-glass design that generates electricity from both sides of the panel.",
            specs: ["Cell Type: N- type Mono-crystalline",
                "Maximum Power - Pmax  [Wp]: 720W",
                "Maximum Power Voltage - Vmp  [V]: 40.89V",
                "Maximum Power Current - Imp  [A]: 17.61A",
                "Open Circuit Voltage - Voc  [V]: 49.04V",
                "Short Circuit Current - Isc  [A]: 18.67A",
                "Module Efficiency [%]: 23.18%",
                "Dimensions:2384×1303×33 mm"
            ],
            whatsappMsg: "720W Jinko Bifacial Solar Panel"
        },

        {id: "p31", pageUrl: "products/geya-32a-ats.html",
            name: "Geya 32A Automatic Transfer Switch",
            category: ["Switches","Changeover"], "subcategory": "Automatic Changeover (ATS)",
            price: 1200,
            stock: true,
            mainImg: "images/geya-ats-1.png",
            thumbnails: ["images/geya-ats-2.png","images/geya-ats-3.png","images/geya-ats-4.png"],
            description: "The W2R automatic transfer switch is a PC-class dual-power transfer device for circuits that require automatic changeover between a normal supply and an alternate supply. It is suitable for use in power supply systems with a rated voltage of 50Hz, AC 220V, and a rated current of 32A. The device can be used in various applications such as residential, commercial, and industrial settings where uninterrupted power supply is critical.",
            whatsappMsg: "Geya 32A Automatic Transfer Switch"
        },

        {id: "p32", pageUrl: "products/geya-63a-ats.html",
            name: "Geya 63A Automatic Transfer Switch",
            category: ["Switches","Changeover"], "subcategory": "Automatic Changeover (ATS)",
            price: 1600,
            stock: true,
            mainImg: "images/geya-ats-1.png",
            thumbnails: ["images/geya-ats-2.png","images/geya-ats-3.png","images/geya-ats-4.png"],
            description: "The W2R automatic transfer switch is a PC-class dual-power transfer device for circuits that require automatic changeover between a normal supply and an alternate supply. It is suitable for use in power supply systems with a rated voltage of 50Hz, AC 220V, and a rated current of 32A. The device can be used in various applications such as residential, commercial, and industrial settings where uninterrupted power supply is critical.",
            whatsappMsg: "Geya 63A Automatic Transfer Switch"
        },

        {id: "p33", pageUrl: "products/geya-100a-ats.html",
            name: "Geya 100A Automatic Transfer Switch",
            category: ["Switches","Changeover"], "subcategory": "Automatic Changeover (ATS)",
            price: 1800,
            stock: true,
            mainImg: "images/geya-ats-1.png",
            thumbnails: ["images/geya-ats-2.png","images/geya-ats-3.png","images/geya-ats-4.png"],
            description: "The W2R automatic transfer switch is a PC-class dual-power transfer device for circuits that require automatic changeover between a normal supply and an alternate supply. It is suitable for use in power supply systems with a rated voltage of 50Hz, AC 220V, and a rated current of 32A. The device can be used in various applications such as residential, commercial, and industrial settings where uninterrupted power supply is critical.",
            whatsappMsg: "Geya 100A Automatic Transfer Switch"
        },

        {id: "p34", pageUrl: "products/SUN-6K-OG01LP1-EU-AM2.html",
            name: "Deye SUN-6K-OG01LP1-EU-AM2 6kW Off-grid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "Off-grid Inverters"],
            price: 11200,
            stock: true,
            mainImg: "images/deye-6k-off.png",
            thumbnails: ["images/deye-6k-off-1.png"],
            description: "Deye SUN-6K-OG01LP1-EU-AM2 6kW Off-grid Inverter",
            specs: [
                "Rated AC Output Power: 6,000 W (pure sine wave)",
                "Max PV Access Power: 10,000 W",
                "Max PV Input Voltage: 500 V",
                "MPPT Range: 150 V – 425 V (Dual MPPT trackers)",
                "Battery Compatibility: 40 V – 60 V (Lead-acid or Lithium-ion, with self-adaptation to BMS)",
                "Max Charging / Discharging Current: 135 A",
                "Max Efficiency: 97.6%",
                "Parallel Support: Up to 16 units in off-grid/hybrid mode",
                "Protection Rating: IP65 (dust and water resistant)",
                "Operating Temperature: -40°C to +60°C",
                "Communication: RS232, RS485, CAN, and built-in Wi-Fi",
            ],
            whatsappMsg: "Deye SUN-6K-OG01LP1-EU-AM2 6kW Off-grid Inverter"
        },

        {id: "p35", pageUrl: "products/SUN-5K-SG03LP1-EU.html",
            name: "Deye SUN-5K-SG03LP1-EU 5kW Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 22000,
            stock: true,
            mainImg: "images/Deye-5k-hy.png",
            thumbnails: ["images/Deye-5k-hy-1.png", "images/Deye-5k-hy-2.png"],
            description: "The Deye SUN-5K-SG03LP1-EU is a 5 kW single-phase low-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Rated AC Output: 5000W (single-phase, 220/230V)",
                "Max AC Output: 5500W",
                "Max PV Input Power: 6500W",
                "Max DC Input Power: 6500W (up to 500V max input voltage)",
                "MPPT Trackers: 2 independent MPPT trackers (150V–425V range)",
                "Battery Compatibility: 40V–60V low-voltage lead-acid or lithium-ion batteries",
                "Max Charge/Discharge Current: 120A",
                "Max Efficiency: 97.6% (European efficiency 96.5%)",
                "Protection Degree: IP65 (weather-resistant for outdoor installation)",
                "Display & Control: Color LCD touch screen",
                "Dimensions & Weight: 330 × 580 × 232 mm; approx. 20.5 kg net weight",
            ],
            whatsappMsg: "Deye SUN-5K-SG03LP1-EU 5kW Solar Hybrid Inverter"
        },

        {id: "p36", pageUrl: "products/SUN-6K-SG04LP1-EU-SM2.html",
            name: "Deye SUN-6K-SG04LP1-EU 6kW Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 22500,
            stock: true,
            mainImg: "images/deye-6k-hy.png",
            thumbnails: ["images/deye-6k-hy-1.png", "images/deye-6k-hy-2.png", "images/deye-6k-hy-3.png"],
            description: "The Deye SUN-6K-SG04LP1-EU is a 6 kW single-phase low-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Inverter Type: Single-phase hybrid solar inverter",
                "Rated AC Output Power: 6,000 W (6 kW)",
                "Max PV Input Power: Up to 12,000 W (depending on configuration) / 9,600 W",
                "MPPT Trackers: 2 independent MPPT trackers (1 string per MPPT)",
                "MPPT Voltage Range: 150 V – 425 V (Max PV voltage: 500 V)",
                "Battery Support: Low-voltage lead-acid or lithium-ion batteries (40–60 V range)",
                "Max Charge / Discharge Current: 135 A – 140 A",
                "Max Efficiency: 97.6% (Euro efficiency: 96.5%)",
                "Protection Rating: IP65 (suitable for outdoor installation)",
                "Dimensions & Weight: 376 × 470 × 241.5 mm; approx. 17.6 – 19 kg"
            ],
            whatsappMsg: "Deye SUN-6K-SG04LP1-EU 6kW Solar Hybrid Inverter"
        },

        {id: "p37", pageUrl: "products/SUN-8K-SG01LP1-EU.html",
            name: "Deye SUN-8K-SG01LP1-EU 8kW Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 29000,
            stock: true,
            mainImg: "images/Deye-8k-hy.png",
            thumbnails: ["images/Deye-8k-hy-1.png"],
            description: "The Deye SUN-8K-SG01LP1-EU is a 8 kW single-phase low-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Rated AC Output: 8,000W (Max AC output: 8,800W)",
                "Max PV Input Power: 10,400W",
                "Max DC Input Voltage: 500V",
                "MPPT Voltage Range: 150V – 425V (2 independent MPPT trackers)",
                "Max DC Input Power: 10,400W",
                "Battery Compatibility: Low-voltage 40–60V (Lead-acid or Lithium-ion)",
                "Charge/Discharge Current: Max 190A / 190A",
                "MPPT Trackers: 2 MPPT trackers with 2+2 string configuration (Max efficiency: 97.6%)",
                "Protection Rating: IP65 dust and water resistance",
                "Parallel Operation: Supports up to 16 units in parallel (on/grid and off-grid)",
                "Control & Interface: Color touch LCD, RS485/CAN communication, and 6 programmable time periods for battery charging/discharging.",
                "Dimensions & Weight:"
            ],
            whatsappMsg: "Deye SUN-8K-SG01LP1-EU 8kW Solar Hybrid Inverter"
        },

        {id: "p38", pageUrl: "products/SUN-10K-SG02LP1-EU-AM3.html",
            name: "Deye SUN-10K-SG02LP1-EU-AM3 10kW Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 42000,
            stock: true,
            mainImg: "images/Deye-10k-hy.png",
            thumbnails: ["images/Deye-10k-hy-1.png", "images/Deye-10k-hy-2.png"],
            description: "The Deye SUN-10K-SG02LP1-EU-AM3 is a 10 kW single-phase low-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Rated AC Output Power: 10,000 W (10 kW)",
                "Battery Compatibility: Low-voltage (LV) 48V lead-acid or lithium-ion batteries (operating range 40V–60V)",
                "Max Charge/Discharge Current: 220 A",
                "MPPT Trackers: 3 independent MPPT trackers (with multiple string inputs)",
                "Maximum Efficiency: Up to 97.6%",
                "Enclosure Rating: IP65 dust and water resistance for outdoor installation",
                "Physical Dimensions: 420 x 670 x 233 mm",
                "Weight: 35.6 kg"
            ],
            whatsappMsg: "Deye SUN-10K-SG02LP1-EU-AM3 10kW Solar Hybrid Inverter"
        },

        {id: "p39", pageUrl: "products/SUN-12K-SG02LP1-EU-AM3.html",
            name: "Deye SUN-12K-SG02LP1-EU-AM3 12kW Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 44000,
            stock: true,
            mainImg: "images/Deye-10k-hy.png",
            thumbnails: ["images/Deye-10k-hy-1.png", "images/Deye-10k-hy-2.png"],
            description: "The Deye SUN-12K-SG02LP1-EU-AM3 is a 12 kW single-phase low-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Type: Single-phase hybrid inverter (on-grid, off-grid, and UPS modes)",
                "Rated AC Output: 12,000 W (12 kW)",
                "Battery Compatibility: Low-voltage 48V (40V–60V) lead-acid or lithium-ion batteries",
                "Max Charge/Discharge Current: 250 A",
                "MPPT Trackers: 3 independent MPPT trackers",
                "Max Efficiency: Up to 97.6% (Euro efficiency 96.5%)",
                "Protection Rating: IP65 (outdoor-rated)",
                "Parallel Operation: Support for up to 16 units in parallel",
                "Additional Features: Colorful touch LCD, AC coupling support, generator energy storage support, and Wi-Fi monitoring.",
                "Dimensions & Weight: 420 x 670 x 233 mm, weighing 35.6 kg"
            ],
            whatsappMsg: "Deye SUN-12K-SG02LP1-EU-AM3 12kW Solar Hybrid Inverter"
        },

        {id: "p40", pageUrl: "products/SUN-12K-SG04LP3-EU.html",
            name: "Deye SUN-12K-SG04LP3-EU 12kW Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 47000,
            stock: true,
            mainImg: "images/Deye-10k-hy.png",
            thumbnails: ["images/Deye-10k-hy-1.png", "images/Deye-10k-hy-2.png"],
            description: "The Deye SUN-12K-SG04LP3-EU is a 12 kW three-phase low-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Rated AC Output Power: 12,000 W (Max AC output: 13,200 W)",
                "Battery Compatibility: 48V low-voltage Lead-acid or Lithium-ion (Voltage range: 40–60V)",
                "Max Charge / Discharge Current: 240 A",
                "Max DC Input Power: 15,600 W (Dual MPPT trackers, 200–650V MPPT range)",
                "Max Efficiency: 97.6% (European efficiency: 97.0%)",
                "AC Output Voltage/Frequency: 230/400V, 50/60 Hz (3L/N/PE)",
                "Enclosure / Protection Rating: IP65",
                "Dimensions & Weight: 422 × 699.3 × 279 mm; 33.6 kg",
                "Parallel Operation: Supports up to 10 units in parallel"
            ],
            whatsappMsg: "Deye SUN-12K-SG04LP3-EU 12kW Solar Hybrid Inverter"
        },

        {id: "p41", pageUrl: "products/SUN-16K-SG01LP1-EU.html",
            name: "Deye SUN-16K-SG01LP1-EU 16kW Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 55300,
            stock: true,
            mainImg: "images/deye-16k.png",
            thumbnails: ["images/deye-16k-1.png", "images/deye-16k-2.png"],
            description: "The Deye SUN-16K-SG01LP1-EU is a 16 kW single-phase low-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Rated AC Output: 16,000 W (16 kW)",
                "Max DC Input Power: 25600 W",
                "Battery Compatibility: Low-voltage lead-acid or lithium-ion batteries (40–60V)",
                "Max Charge/Discharge Current: 290 A",
                "MPPT Range: 150 V to 425 V",
                "MPPT Trackers: 3 independent MPPT trackers",
                "Max Efficiency: 97.60%",
                "Protection Rating: IP65 (dustproof and water-resistant for outdoor installation)",
                "Dimensions & Weight: 464 x 763 x 282 mm, weighing 52 kg"
            ],
            whatsappMsg: "Deye SUN-16K-SG01LP1-EU 16kW Solar Hybrid Inverter"
        },

        {id: "p42", pageUrl: "products/SUN-16K-SG05LP3-EU-SM2.html",
            name: "Deye SUN-16K-SG05LP3-EU-SM2 16kW Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 63000,
            stock: true,
            mainImg: "images/deye-16k-3p.png",
            thumbnails: ["images/deye-16k-3p-1.png"],
            description: "The Deye SUN-16K-SG05LP3-EU-SM2 is a 16 kW three-phase low-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Rated AC Output: 16 kW (3-phase, 100% unbalanced output supported)",
                "MPPT Inputs: 2 independent MPPT trackers (PV voltage range 160–650V, max PV input power up to around 20,800W–32,000W depending on configuration)",
                "Battery Compatibility: 48V low-voltage lead-acid or lithium-ion batteries (40–60V range) with self-adapt BMS",
                "Max Charge/Discharge Current: Up to 350A",
                "Maximum efficiency: 97.6%",
                "Parallel Operation: Supports up to 10 units in parallel for on-grid and off-grid setups",
                "Additional Features: AC coupling to retrofit existing solar systems, diesel generator energy support, 6 programmable time periods for battery charging/discharging, and IP65 environmental protection"
            ],
            whatsappMsg: "Deye SUN-16K-SG05LP3-EU-SM2 16kW Solar Hybrid Inverter"
        },

        {id: "p43", pageUrl: "products/SUN-18K-SG05LP3-EU-SM2.html",
            name: "Deye SUN-18K-SG05LP3-EU-SM2 18kW 3phase Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 67000,
            stock: true,
            mainImg: "images/deye-16k-3p.png",
            thumbnails: ["images/deye-16k-3p-1.png"],
            description: "The Deye SUN-18K-SG05LP3-EU-SM2 is a 18 kW three-phase low-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Rated AC Output: 18 kW (3-phase, 100% unbalanced output supported)",
                "MPPT Inputs: 2 independent MPPT trackers (PV voltage range 160–650V, max PV input power up to around 20,800W–32,000W depending on configuration)",
                "Battery Compatibility: 48V low-voltage lead-acid or lithium-ion batteries (40–60V range) with self-adapt BMS",
                "Max Charge/Discharge Current: Up to 350A",
                "Maximum efficiency: 97.6%",
                "Parallel Operation: Supports up to 10 units in parallel for on-grid and off-grid setups",
                "Additional Features: AC coupling to retrofit existing solar systems, diesel generator energy support, 6 programmable time periods for battery charging/discharging, and IP65 environmental protection"
            ],
            whatsappMsg: "Deye SUN-18K-SG05LP3-EU-SM2 18kW Solar Hybrid Inverter"
        },

        {id: "p44", pageUrl: "products/SUN-20K-SG05LP3-EU-SM2.html",
            name: "Deye SUN-20K-SG05LP3-EU-SM2 20kW 3phase Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 75000,
            stock: true,
            mainImg: "images/deye-16k-3p.png",
            thumbnails: ["images/deye-16k-3p-1.png"],
            description: "The Deye SUN-20K-SG05LP3-EU-SM2 is a 20 kW three-phase low-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Rated AC Output: 20 kW (3-phase, 100% unbalanced output supported)",
                "MPPT Inputs: 2 independent MPPT trackers (PV voltage range 160–650V, max PV input power up to around 20,800W–32,000W depending on configuration)",
                "Battery Compatibility: 48V low-voltage lead-acid or lithium-ion batteries (40–60V range) with self-adapt BMS",
                "Max Charge/Discharge Current: Up to 350A",
                "Maximum efficiency: 97.6%",
                "Parallel Operation: Supports up to 10 units in parallel for on-grid and off-grid setups",
                "Additional Features: AC coupling to retrofit existing solar systems, diesel generator energy support, 6 programmable time periods for battery charging/discharging, and IP65 environmental protection"
            ],
            whatsappMsg: "Deye SUN-20K-SG05LP3-EU-SM2 20kW Solar Hybrid Inverter"
        },

        {id: "p45", pageUrl: "products/SUN-25K-SG01-HP3-EU-AM2.html",
            name: "Deye SUN-25K-SG01-HP3-EU-AM2 25kW 3phase Solar Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 93000,
            stock: true,
            mainImg: "images/deye-25k.png",
            thumbnails: ["images/deye-25k-1.png", "images/deye-25k-2.png"],
            description: "The Deye SUN-25K-SG01-HP3-EU-AM2 is a 25 kW three-phase high-voltage hybrid solar inverter designed for residential and light commercial use",
            specs: [
                "Rated AC Output Power: 25 kW (three-phase 230/400V or 220/380V, 50/60 Hz)",
                "MPPT Trackers: 2 independent MPPT trackers",
                "Max PV Input Voltage: 1000V (MPPT range typically 150V–850V / 300V–850V)",
                "Battery Compatibility: High-voltage lithium-ion (or compatible lead-acid) batteries, operating range generally 160V–700V (up to 180V–800V depending on configuration)",
                "Max Charging / Discharging Current: 50A",
                "Max Efficiency: Up to 97.6% (Euro efficiency ~97.0%)",
                "Protection Rating: IP65 (suitable for outdoor installation)",
                "Operating Temperature: -40°C to +60°C"
            ],
            whatsappMsg: "Deye SUN-25K-SG01-HP3-EU-AM2 25kW Solar Hybrid Inverter"
        },

        {id: "p46", pageUrl: "products/GL48200S.html",
            name: "Megatank GT Powertank GL48200S 48V 200Ah Lithium-ion Battery",
            category: "Batteries", "subcategory": "Lithium Batteries",
            price: 24000,
            stock: true,
            mainImg: "images/mega-10kwh.png",
            thumbnails: ["images/mega-10kwh-1.png", "images/mega-10kwh-2.png"],
            description: "The Megatank GT Powertank GL48200S is a 48V 200Ah lithium-ion battery designed for solar energy storage applications, providing reliable and efficient energy storage for residential and commercial solar systems.",
            specs: [
                "Rated voltage(V)：51.2V",
                "Rated capacity(Wh)：10547Wh@100A/25℃",
                "Discharging voltage range(V)：44.8V - 56V",
                "Charging voltage range(V)：55.2V - 56V",
                "Charging mode：CC-CV",
                "Recommended charging/discharging current(V)：50A",
                "Max. continuous charging/discharging current(V)：100A",
                "Peak discharging current(V)：130≤I<200A@10sec; 200≤I<300A@3sec",
                "Max continuous output power(W)：5000W",
                "Operating temperature range(°C)：0℃-55℃ (charging)；-20℃-55℃ (discharging)",
                "Ambient temperature range(°C)：Recommended-10℃-40℃",
                "Cycle life：6000 cycles",
                "Built-in fire extinguisher：Optional"
            ],
            whatsappMsg: "Megatank GT Powertank GL48200S 48V 200Ah Lithium-ion Battery"
        },

        {id: "p47", pageUrl: "products/SPS-220V-6kW-15kWh.html",
            name: "Smart Power Station 220V/6kW 15kWh",
            category: ["Power Stations", "Inverters", "Batteries"], "subcategory": ["Smart Power Stations", "Lithium Batteries"],
            price: 22000,
            stock: true,
            mainImg: "images/sps6k.png",
            thumbnails: ["images/sps6k-1.png", "images/sps6k-2.png"],
            description: "The Blue Carbon Smart Power Station is an all-in-one solar and lithium-ion energy storage system built by Blue Carbon for residential, rural, and light commercial use.",
            specs: [
                "Battery Parameter",
                "Nominal capacity: 300Ah",
                "Nominal voltage: 51.2V",
                "Electricity(kWh): 15kWh",
                "Inverter AC Output",
                "Rated power: 5kW",
                "Peak power: 10kW",
                "Max power(kW): 6kW",
                "Voltage(VAC): 208/220/230/240",
                "Frequency: 50/60Hz±0.1%",
                "Switch time (ms): 10(normal mode)/ 10(UPS mode)",
                "Max.parallel quantity: 9 groups(54kWh)",
                "Photovoltaic/AC Input",
                "Rated input voltage (VAC): 208/220/230/240;L+N+PE",
                "Solar charger type: MPPT",
                "Max PV input current / input power: 18A/6000W",
                "MPPT range@operating voltage (VDC): "
            ],
            whatsappMsg: "Smart Power Station 220V/6kW 15kWh"
        },

        {id: "p48", pageUrl: "products/SPS-220V-12kW-30kWh.html",
            name: "Smart Power Station 220V/12kW 30kWh",
            category: ["Power Stations", "Inverters", "Batteries"], "subcategory": ["Smart Power Stations", "Lithium Batteries"],
            price: 45000,
            stock: true,
            mainImg: "images/sps12k.png",
            thumbnails: ["images/sps12k-1.png", "images/sps12k-2.png"],
            description: "The Blue Carbon Smart Power Station is an all-in-one solar and lithium-ion energy storage system built by Blue Carbon for residential, rural, and light commercial use.",
            specs: [
                "Battery Parameter",
                "Nominal capacity: 600Ah",
                "Nominal voltage: 51.2V",
                "Electricity(kWh): 30kWh",
                "Inverter AC Output",
                "Max power(kW): 12kW",
                "Voltage(VAC): 208/220/230/240",
                "Frequency: 50/60Hz±0.1%",
                "Switch time (ms): 10(normal mode)/ 10(UPS mode)",
                "Max.parallel quantity: 4 groups(48kWh)",
                "Photovoltaic/AC Input",
                "Rated input voltage (VAC): 208/220/230/240;L+N+PE",
                "Solar charger type: MPPT",
                "Max PV input current / input power: 18A/6000W ×2",
                "MPPT range@operating voltage per unit(VDC): 120~450"
            ],
            whatsappMsg: "Smart Power Station 220V/12kW 30kWh"
        },

        {id: "p49", pageUrl: "products/SPS-220V-18kW-45kWh.html",
            name: "Smart Power Station 220V/18kW 45kWh",
            category: ["Power Stations", "Inverters", "Batteries"], "subcategory": ["Smart Power Stations", "Lithium Batteries"],
            price: 75000,
            stock: true,
            mainImg: "images/sps18k.png",
            thumbnails: ["images/sps18k-1.png"],
            description: "The Blue Carbon Smart Power Station is an all-in-one solar and lithium-ion energy storage system built by Blue Carbon for residential, rural, and light commercial use.",
            specs: [
                "Battery Parameter",
                "Nominal capacity: 900Ah",
                "Nominal voltage: 51.2V",
                "Electricity(kWh): 45kWh",
                "Inverter AC Output",
                "Max power(kW): 18kW",
                "Voltage(VAC): 208/220/230/240",
                "Frequency: 50/60Hz±0.1%",
                "Switch time (ms): 10(normal mode)/ 10(UPS mode)",
                "Max.parallel quantity: 3 groups(54kWh)",
                "Photovoltaic/AC Input",
                "Rated input voltage (VAC): 208/220/230/240;L+N+PE",
                "Solar charger type: MPPT",
                "Max PV input current / input power: 18A/6000W ×3",
                "MPPT range@operating voltage per unit(VDC): 120~450"
            ],
            whatsappMsg: "Smart Power Station 220V/18kW 45kWh"
        },

        {id: "p50", pageUrl: "products/srne-hv-60kwh.html",
            name: "SRNE 61.4kWh High Voltage Lithium Battery",
            category: "Batteries", "subcategory": ["Lithium Batteries", "High Voltage Batteries"],
            price: 170000,
            stock: true,
            mainImg: "images/srne-hv.png",
            thumbnails: ["images/srne-hv-1.png", "images/srne-hv-2.png"],
            description: "The SRNE SR-Ket60A is a 61.4 kWh high-voltage lithium iron phosphate (LiFePO4/LFP) battery energy storage system (ESS) designed for commercial, industrial, and high-capacity residential solar setups",
            specs: [
                "Battery Module Qty in series: 12",
                "System Nominal Voltage (V): 614.4",
                "System Operating Min.Voltage (V): 537.6",
                "System Operating Max.Voltage (V): 700.8",
                "System Energy (kWh): 61.4",
                "System Usable Energy (kWh): 58.4",
                "Weight Approximate (kg): 595.8"
            ],
            whatsappMsg: "SRNE 61.4kWh High Voltage Lithium Battery"
        },

        {id: "p51", pageUrl: "products/srne-60kw.html",
            name: "SRNE 60kW Three-phase High Voltage Hybrid Solar Storage Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "High voltage Inverters", "On/Off-grid Inverters"],
            price: 75000,
            stock: true,
            mainImg: "images/srne-60kw.png",
            thumbnails: ["images/srne-60kw-1.png", "images/srne-60kw-2.png", "images/srne-60kw-3.png"],
            description: "SRNE 60kW Three-phase high-voltage hybrid solar storage inverter engineered for commercial and industrial (C&I) applications, providing efficient energy management and grid support capabilities.",
            specs: [
                "Rated Output Power: 60000W",
                "Max. Apparent Power: 66000VA",
                "Rated Output Current: 86.6Aac",
                "Max. Output Current: 95.3Aac",
                "Load Motor Capacity: 25HP",
                "Max. PV Input Power: 96000W",
                "Switch Time: 10ms (typical value)"
            ],
            whatsappMsg: "SRNE 60kW Three-phase High Voltage Hybrid Solar Storage Inverter"
        },

        {id: "p52", pageUrl: "products/SR-EOS02B-12.html",
            name: "SRNE 12.8V 200Ah SR-EOS02B-12 Lithium Iron Phosphate Battery",
            category: "Batteries", "subcategory": "Lithium Batteries",
            price: 7000,
            stock: true,
            mainImg: "images/srne-12-200.jpg",
            thumbnails: ["images/srne-12-200-1.jpg", "images/srne-12-200-2.jpg"],
            description: "The SRNE SR-EOS02B-12 is a compact, high-performance 12.8V 200Ah Lithium Iron Phosphate (LiFePO₄) battery module designed by SRNE Solar. It functions as a robust energy storage solution for residential solar setups, off-grid systems, RVs, and backup power applications.",
            specs: [
                "Nominal Voltage: 12.8V",
                "Rated Capacity: 200Ah",
                "Rated Energy: 2.56 kWh",
                "Battery Chemistry: LiFePO₄ (A-grade cells)",
                "Cycle Life: 6,000 cycles (at 80% DOD, 0.2C, 25°C)",
                "Weight: 23 kg",
                "Protection Rating: IP30",
                "Scalability: Supports up to 4 units connected in parallel",
                "Communication & Monitoring: CAN, RS485, USB interface for PC setup, standard Bluetooth, and optional Wi-Fi via mobile app.",
                "Installation: Floor or wall mounting (requires a solid wall >80mm)"
            ],
            whatsappMsg: "SRNE SR-EOS02B-12 12.8V 200Ah Lithium Iron Phosphate Battery"
        },

        {id: "p53", pageUrl: "products/SR-SE05B.html",
            name: "SRNE 51.2V 100Ah 5.12kWh SR-SE05B Lithium Iron Phosphate Battery",
            category: "Batteries", "subcategory": "Lithium Batteries",
            price: 9500,
            stock: true,
            mainImg: "images/SR-SE05B.jpg",
            thumbnails: ["images/SR-SE05B-1.jpg", "images/SR-SE05B-2.jpg"],
            description: "The SRNE SR-SE05B is a high-performance 5.12 kWh low-voltage Lithium Iron Phosphate (LiFePO4) battery module engineered for residential and light commercial solar energy storage. It functions as a wall-mounted or floor-standing component within a 48V-class system, offering extensive longevity and scalable energy capacity.",
            specs: [
                "Battery Type: LiFePO4 (LFP)",
                "Rated Voltage: 51.2V (48V class)",
                "Rated Capacity: 100Ah",
                "Total Energy: 5.12 kWh",
                "Cycle Life: 6,000 cycles",
                "Max Charging Voltage: 57.6V (Over-discharge protection at 44.8V)",
                "Weight: 44 kg",
                "Protection Rating: IP30",
                "Mounting: Wall or floor mounting",
                "Scalability: Connect up to 16 units in parallel without DIP switches",
                "Communication: CAN, RS485, USB, Wi-Fi, and Bluetooth app monitoring"
            ],
            whatsappMsg: "SRNE SR-SE05B 51.2V 100Ah 5.12kWh Lithium Iron Phosphate Battery"
        },

        {id: "p54", pageUrl: "products/mc4.html",
            name: "MC4 Solar Connector, single (10 pairs)",
            category: "Accessories", "subcategory": "Solar Connectors",
            price: 250,
            stock: true,
            mainImg: "images/mc4.png",
            thumbnails: ["images/mc4-1.png", "images/mc4-2.png"],
            description: "The MC4 Solar Connector is a high-performance, weather-resistant connector designed for use with solar panels. It provides a secure and reliable connection for transmitting electrical power from the solar panels to the inverter or charge controller.",
            specs: [
                "Components: 1 Male connector and 1 Female connector (with tin/silver-plated copper contacts and UV-resistant PPO/PC housing)",
                "Rated Voltage: 1000V DC to 1500V DC",
                "Rated Current: Up to 30A",
                "Compatible Wire Size: 2.5mm² to 6mm² (14 AWG to 10 AWG)",
                "Waterproof Rating: IP67",
                "Operating Temperature: -40°C to +90°C"
            ],
            whatsappMsg: "MC4 Solar Connector, single"
        },

        {id: "p55", pageUrl: "products/RTM010P.html",
            name: "10W polycrystalline solar panel",
            category: "Solar Panels", "subcategory": "Polycrystalline",
            price: 60,
            stock: true,
            mainImg: "images/RTM010P.png",
            thumbnails: ["images/RTM010P-1.png", "images/RTM010P-2.png"],
            description: "A compact, 10-watt polycrystalline solar panel designed for small-scale and off-grid electrical needs, this mini solar module delivers highly reliable energy with minimal maintenance overhead.",
            specs: [
                "Rated Maximum Power (Pmax): 10W",
                "Power Tolerance Range: 0~+5W",
                "Open Circuit Voltage (Voc): 21.60V",
                "Peak Voltage (Vmp): 18.20V",
                "Short Circuit Current (Isc): 0.61A",
                "Peak Current (Imp): 0.55A",
                "Max.System Voltage: 1000V",
                "Max.Series Fuse Rating: 15A",
                "Operating Temperature: -40°C to +85°C",
                "Module Application: ClassA",
                "Dimension: 48918517mm"
            ],
            whatsappMsg: "10W polycrystalline solar panel"
        },

        {id: "p56", pageUrl: "products/RTM015M.html",
            name: "15W monocrystalline solar panel",
            category: "Solar Panels", "subcategory": "Monocrystalline",
            price: 60,
            stock: true,
            mainImg: "images/RTM010P.png",
            thumbnails: ["images/RTM010P-1.png", "images/RTM010P-2.png"],
            description: "A compact, 15-watt monocrystalline solar panel designed for small-scale and off-grid electrical needs, this mini solar module delivers highly reliable energy with minimal maintenance overhead.",
            specs: [
                "Rated Maximum Power (Pmax): 15W",
                "Power Tolerance Range: 0～+5W",
                "Open Circuit Voltage (Voc): 23.40V",
                "Peak Voltage (Vmp): 19.50V",
                "Short Circuit Current (Isc): 0.85A",
                "Peak Current (Imp): 0.77A",
                "Max.System Voltage: 1000V",
                "Max.Series Fuse Rating: 15A",
                "Module Application: ClassA",
                "Dimension: 350*350*17mm"
            ],
            whatsappMsg: "15W monocrystalline solar panel"
        },

        {id: "p57", pageUrl: "products/RTM330M.html",
            name: "330W monocrystalline solar panel",
            category: "Solar Panels", "subcategory": "Monocrystalline",
            price: 1000,
            stock: true,
            mainImg: "images/RTM330M.png",
            description: "330-watt monocrystalline solar panel designed for residential and commercial solar energy systems, providing high efficiency and reliable performance in various environmental conditions.",
            specs: [
                "Rated Maximum Power (Pmax): 330W",
                "Power Tolerance Range: ±3%",
                "Open Circuit Voltage (Voc): 26.18V",
                "Peak Voltage (Vmp): 21.99V",
                "Short Circuit Current (Isc): 15.76A",
                "Peak Current (Imp): 15.01A",
                "Module [T98] max [°C ] 70",
                "Max System Voltage 1500VDC",
                "Max Series Fuse Rating 20A",
                "Power Sorting 0~5W",
                "Module Application Class A",
                "Dimension 1530*880*30mm"
            ],
            whatsappMsg: "330W monocrystalline solar panel"
        },

        {id: "p58", pageUrl: "products/RT-HY6-2KW-48P1-II.html",
            name: "Restar 6.2kW Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 6500,
            stock: true,
            mainImg: "images/restar4k.png",
            description: "The RT-HY6.2KW-48P1-II is a 6.2 kW single-phase (1-phase) on/off-grid hybrid solar inverter charger. It manages solar power generation, battery charging, and grid or generator inputs within a single system to provide an uninterrupted pure sine wave AC output.",
            specs: [
                "Operating Temperature Range:-10~ 50°C",
                "PV INPUT:",
                "Nominal operating voltage:240Vdc",
                "Vmax PV:500Vdc",
                "PV input voltage range:60-450Vdc",
                "Imax PV:22A",
                "Full load MPPT range:240~450Vdc",
                "Maximum PV Input Power: 6500W",
                "Maximum Solar Charging Current:120A",
                "GRID/AC OUTPUT:",
                "Nominal Output Voltage:220/230/240Vac",
                "Feed-in Grid Voltage Range:195~253Vac",
                "Feed-in Grid Frequency Range:50±1Hz",
                "Nominal Output Current:27.0A",
                "Power Factor Range:>0.99",
                "Maximum Conversion Efficiency(DC/AC):97%",
                "Nominal Operating Frequency:50/60Hz",
                "TWO LOAD OUTPUT POWER:",
                "Full Load:6200W",
                "Maximum Main Load:6200W",
                "Maximum Second Load:2066W",
                "Main Load Cut Off Voltage:52Vdc",
                "Main Load Return Voltage:54Vdc",
                "AC INPUT:",
                "Nominal operating voltage:230Vac",
                "Maximum input current:40A",
                "Nominal operating frequency:50/60Hz",
                "Surge power:12400VA",
                "Maximum AC Charging Current:100A",
                "BATTERY:",
                "Battery voltage:48Vd"
            ],
            whatsappMsg: "Restar 6.2kW Hybrid Inverter"
        },

        {id: "p59", pageUrl: "products/RT-HY8-2KW-48P1.html",
            name: "Restar 8.2kW Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 11000,
            stock: true,
            mainImg: "images/restar4k.png",
            description: "The RT-HY8.2KW-48P1-II is a 8.2 kW single-phase (1-phase) on/off-grid hybrid solar inverter charger. It manages solar power generation, battery charging, and grid or generator inputs within a single system to provide an uninterrupted pure sine wave AC output.",
            specs: [
                "PV INPUT:",
                "Nominal operating voltage:360Vdc",
                "Vmax PV:500Vdc",
                "PV input voltage range: 90-450Vdc",
                "Imax PV/Channels:18.0A/2Channels",
                "Full load MPPT range:360-450Vdc",
                "Maximum PV Input Power: 5400W+5400W",
                "Maximum Solar Charging Current:160A",
                "GRID/AC OUTPUT:",
                "Nominal Output Voltage:220/230/240Vac",
                "Feed-in Grid Voltage Range:195~253Vac",
                "Feed-in Grid Frequency Range:50±1Hz",
                "Nominal Output Current:35.6A",
                "Power Factor Range:>0.99",
                "Maximum Conversion Efficiency(DC/AC):98%",
                "Nominal Operating Frequency:50/60Hz",
                "TWO LOAD OUTPUT POWER:",
                "Full Load:8200W",
                "Maximum Main Load:8200W",
                "Maximum Second Load:2733W",
                "Main Load Cut Off Voltage:52VDC",
                "Main Load Return Voltage:54VDC",
                "AC INPUT:",
                "Nominal operating voltage:230Vac",
                "Maximum input current: 40A",
                "Nominal operating frequency: 50/60Hz",
                "Surge power:16400VA",
                "Maximum AC Charging Current: 140A",
                "BATTERY:",
                "Battery voltage:48VDC",
                "Maximum battery current:190A"
            ],
            whatsappMsg: "Restar 8.2kW Hybrid Inverter"
        },

        {id: "p60", pageUrl: "products/RTHY10-2KW-48P1.html",
            name: "Restar 10.2kW Hybrid Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 12500,
            stock: true,
            mainImg: "images/restar4k.png",
            description: "The RT-HY10.2KW-48P1-II is a 10.2 kW single-phase (1-phase) on/off-grid hybrid solar inverter charger. It manages solar power generation, battery charging, and grid or generator inputs within a single system to provide an uninterrupted pure sine wave AC output.",
            specs: [
                "PV INPUT:",
                "Nominal operating voltage:360Vdc",
                "Vmax PV:500Vdc",
                "PV input voltage range:90-450Vdc",
                "Imax PV/Channels:18.0A/2Channels",
                "Full load MPPT range:360-450Vdc",
                "Maximum PV Input Power: 5400W+5400W",
                "Maximum Solar Charging Current:160A",
                "GRID/AC OUTPUT:",
                "Nominal Output Voltage:220/230/240Vac",
                "Feed-in Grid Voltage Range:195~253Vac",
                "Feed-in Grid Frequency Range:49~51±1Hz",
                "Nominal Output Current:44.3A",
                "Power Factor Range:>0.99",
                "Maximum Conversion Efficiency(DC/AC):98%",
                "Nominal Operating Frequency:50/60Hz",
                "TWO LOAD OUTPUT POWER:",
                "Full Load:10200W",
                "Maximum Main Load:10200W",
                "Maximum Second Load:3400W",
                "Main Load Cut Off Voltage:52VDC",
                "Main Load Return Voltage:54VDC",
                "AC INPUT:",
                "Nominal operating voltage:230Vac",
                "Maximum input current:50A",
                "Nominal operating frequency:50/60Hz",
                "Surge power:20400VA",
                "Maximum AC Charging Current:140A",
                "BATTERY:",
                "Battery voltage: 48VDC",
                "Maximum battery current:212.5A"
            ],
            whatsappMsg: "Restar 10.2kW Hybrid Inverter"
        },

        {id: "p61", pageUrl: "products/RT8H610M.html",
            name: "Restar 610W Monocrystalline Bifacial Solar Panel",
            category: "Solar Panels", "subcategory": ["Monocrystalline", "Bifacial"],
            price: 1550,
            stock: true,
            mainImg: "images/RT8H610M.png",
            description: "The RT8H610M is a high-power mono-crystalline solar panel engineered for commercial and industrial utility-scale power generation. It is designed to maximize energy output within a dense physical footprint, relying on high-efficiency silicon cell structures.",
            specs: [
                "Rated Maximum Power(Pmax) 610W",
                "Power Tolerance Range ±3%",
                "Open Circuit Voltage(Voc) 48.70V±3%",
                "Peak Voltage(Vmp) 40.78V",
                "Short Circuit Current(Isc) 15.83A±3%",
                "Peak Current(Imp) 14.96A",
                "Module [T98] max [°C ] 70",
                "Max.System Voltage 1500VDC",
                "Max.Series Fuse Rating 25A",
                "Power Sorting 0~5W",
                "Module Application Class A",
                "Dimension 2382*1134*30mm"
            ],
            whatsappMsg: "Restar 610W Monocrystalline Bifacial Solar Panel"
        },

        {id: "p62", pageUrl: "products/solis12k.html",
            name: "Solis 12kW 1ph Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 44000,
            stock: true,
            mainImg: "images/solis-12kw.png",
            thumbnails: ["images/solis-12kw-1.png", "images/solis-12kw-2.png", "images/solis-12kw-3.png"],
            description: "A high-capacity energy storage inverter designed for large residential, villa, commercial, and agricultural backup systems",
            specs: [
                "Rated AC Output: 12 kW (single-phase)",
                "Max PV Input Power: Supports up to 24 kW of solar panel (PV) capacity (up to 160% oversized DC power)",
                "MPPT Trackers: 3 independent MPPTs with up to 6 string inputs (max 40A per MPPT)",
                "Battery Compatibility: Low-voltage 48V (40V–60V) Lithium-ion and Lead-acid batteries",
                "Charge/Discharge Current: Up to 250A – 350A depending on exact sub-model setup",
                "Max Efficiency: 97.6% (EU efficiency around 97.2%)",
                "Switching Time: Less than 10ms seamless transfer during grid failure (UPS mode)",
                "Overload Capability: 200% surge overload for 10 seconds in off-grid mode (supports heavy motor, air conditioner, and water pump startups)",
                "Parallel Support: Up to 6 units in parallel for system scaling up to 160 kW",
                "Protection & Build: IP66 dust and waterproof rating, 7-inch LCD/touchscreen display, Bluetooth setup, and SolisCloud remote monitoring support"
            ],
            whatsappMsg: "Solis 12kW 1ph Hybrid Solar Inverter"
        },

        {id: "p63", pageUrl: "products/solis16k.html",
            name: "Solis 16kW 1ph Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 55000,
            stock: true,
            mainImg: "images/solis-12kw.png",
            thumbnails: ["images/solis-12kw-1.png", "images/solis-12kw-2.png", "images/solis-12kw-3.png"],
            description: "A high-capacity energy storage inverter designed for large residential, villa, commercial, and agricultural backup systems",
            specs: [
                "Rated Output Power: 16kW (Single Phase, 220V/230V, 50Hz/60Hz)",
                "Battery Compatibility: Low voltage 40V–60V lithium-ion and lead-acid batteries",
                "Max Charge/Discharge Current: Up to 290A–350A depending on the specific configuration",
                "MPPT Trackers: 3 integrated MPPTs (supporting up to 20A–40A current capacity per MPPT)",
                "PV Input: Supports up to 160% rated DC power (recommended PV array up to 32kW)",
                "Efficiency: Max efficiency of 97.6% (European efficiency 97.0%)"
            ],
            whatsappMsg: "Solis 16kW 1ph Hybrid Solar Inverter"
        },

        {id: "p64", pageUrl: "products/solar-ac.html",
            name: "Glonev Hybrid Solar Air Conditioner",
            category: "Air Conditioners", "subcategory": ["Solar Air Conditioners", "Hybrid Air Conditioners"],
            price: 13500,
            stock: true,
            mainImg: "images/glo-sol.png",
            thumbnails: ["images/glo-sol-1.png"],
            description: "Glonev Hybrid ACDC solar air conditioners are dual-power cooling systems designed to provide high-efficiency indoor cooling by blending power directly from solar panels and the electrical grid",
            specs: [
                "Efficiency Rating: Achieves a maximum Seasonal Energy Efficiency Ratio (SEER) rating of up to 35 to 36, drastically outperforming conventional non-solar AC units.",
                "Energy Savings: Reduces daytime cooling electricity consumption by up to 97% when operating under full sunlight.",
                "Capacity Variations: Typically distributed in 1.5HP (approximately 11,000–12,000 BTU) setups suitable for standard residential rooms and offices.",
                "Typical Hardware & Implementation Packages",
                "Component Kit: A typical standard deployment consists of a Wall-Mounted Indoor Unit, a Brushless DC Compressor Outdoor Unit, and a dedicated 3-panel high-efficiency photovoltaic array.",
                "Smart Monitoring: Modern variants include built-in app integrations to let users check real-time solar/grid energy distribution and track cumulative cost savings."
            ],
            whatsappMsg: "Glonev Hybrid Solar Air Conditioner"
        },

        {id: "p65", pageUrl: "products/650va.html",
            name: "AWP 650VA offline UPS",
            category: "UPS", "subcategory": "Off-line UPS",
            price: 1000,
            stock: true,
            mainImg: "images/650va.png",
            thumbnails: "images/650va-1.png", 
            description: "The AWP 650VA UPS is an entry-level, line-interactive uninterruptible power supply designed to protect desktop computers, networking gear, and small home office electronics from sudden data loss and electrical damage. ",
            specs: [
                "Capacity & Load: 650VA rating with an active power output of 360W to 390W",
                "Battery Configuration: Uses a single 1x 12V/7Ah sealed lead-acid battery.",
                "Outlets: Equipped with 4x US Standard Sockets.",
                "Voltage Regulation: Integrated Boost and Buck AVR stabilizes inputs ranging from roughly 145–295Vac down to a safe 220V/230V/240V output.",
                "Power Management Software: Includes intelligent features that enable an unattended safe shutdown by saving data and turning off a connected computer automatically before the battery drains entirely.",
                "Physical Profile: Compact tower form factor measuring 95 x 320 x 160mm and weighing between 3.8 kg to 4.46 kg"
            ],
            whatsappMsg: "AWP 650VA offline UPS"
        },

        {id: "p66", pageUrl: "products/scc-i48v.html",
            name: "40A PWM Solar Charge Controller 48V",
            category: "Charge Controllers", "subcategory": "PWM",
            price: 550,
            stock: true,
            mainImg: "images/scc-i48v.png",
            thumbnails: ["images/scc-i48v-1.png", "images/scc-i48v-2.png"],
            description: "The 40A PWM Solar Charge Controller 48V is designed to efficiently manage the charging of solar panels and batteries in off-grid solar power systems.",
            specs: [
                "PV Input Voltage: 24/48V",
                "Rated Charge Current: 40A",
                "Battery input voltage: 24/48V",
                "Ambient Temperature Range: -40°C to +60°C",
            ],
            whatsappMsg: "Sukasol 40A PWM Solar Charge Controller 48V"
        },
        
        {id: "p67", pageUrl: "products/scc-i.html",
            name: "30A PWM Solar Charge Controller",
            category: "Charge Controllers", "subcategory": "PWM",
            price: 350,
            stock: true,
            mainImg: "images/scc-i.png",
            thumbnails: ["images/scc-i-1.png", "images/scc-i-2.png"],
            description: "The 30A PWM Solar Charge Controller is designed to efficiently manage the charging of solar panels and batteries in off-grid solar power systems.",
            specs: [
                "PV Input Voltage: 24/48V",
                "Rated Charge Current: 30A",
                "Battery input voltage: 12/24",
                "Ambient Temperature Range: -40°C to +60°C",
            ],
            whatsappMsg: "Sukasol 30A PWM Solar Charge Controller"
        },

        {id: "p68", pageUrl: "products/6W-media-led.html",
            name: "Media 6W LED Bulb",
            category: "Lights", "subcategory": ["LED Bulbs","Energy Saver Bulbs"],
            price: 15,
            stock: true,
            mainImg: "images/6W-media-led.png",
            thumbnails: ["images/6W-media-led-1.png", "images/6W-media-led-2.png"],
            description: "The Media 6W LED Bulb is designed to provide efficient and bright lighting for various applications.",
            specs: [
                "Power Consumption: 6W",
                "Luminous Flux: 540 lumens",
                "Color Temperature: 5000K (Daylight White)",
                "Operating Voltage: 220-240V AC",
            ],
            whatsappMsg: "6W Media LED Bulb"
        },

        {id: "p69", pageUrl: "products/srne-1-5kw.html",
            name: "SRNE 1.5kW (1500W) Single-phase Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "Off-grid Inverters"],
            price: 3000,
            stock: true,
            mainImg: "images/srne-1-5kw.png",
            thumbnails: ["images/srne-1-5kw-1.png"],
            description: "The SRNE 1.5kW (1500W) Single-phase Hybrid Solar Inverter is designed for efficient power conversion in off-grid solar power systems.",
            specs: [
                "Rated Output Power: 1,500W (3,000VA peak power)",
                "Rated Output Voltage: 230Vac (Single-Phase, 50Hz/60Hz)",
                "Battery Voltage: 12V DC (compatible with lead-acid and lithium-ion batteries)",
                "MPPT Solar Controller: Built-in 60A charge controller",
                "Max PV Input Power: 1,000W",
                "MPPT Voltage Range: 15Vdc – 90Vdc",
                "Max PV Open-Circuit Voltage (Voc): 108Vdc",
                "Transfer Switch Time: 10ms (typical)",
                "Weight & Dimensions: Approximately 5.5 kg",
                "Communication Options: RS485, CAN, USB, and optional WiFi"
            ],
            whatsappMsg: "SRNE 1.5kW (1500W) Single-phase Hybrid Solar Inverter"
        },

        {id: "p70", pageUrl: "products/srne-6kw-on.html",
            name: "SRNE 6kW (6000W) Single-phase Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 12000,
            stock: true,
            mainImg: "images/srne-6k-on.png",
            thumbnails: ["images/srne-6k-on-1.png", "images/srne-6k-on-2.png"],
            description: "The SRNE 6kW (6000W) Single-phase Hybrid Solar Inverter is designed for efficient power conversion in off-grid solar power systems.",
            specs: [
                "Rated Output Power: 6,000W (6,000VA, peak power up to 12,000VA)",
                "Rated Output Voltage: 230Vac (Single-Phase, 50Hz/60Hz)",
                "Battery Voltage: 48Vdc (compatible with Li-ion and lead-acid batteries)",
                "PV Input (Solar):",
                "2 independent MPPT ports (99.9% MPPT efficiency)",
                "Max. PV open-circuit voltage: 500Vdc",
                "AC Output: 230Vac single-phase (50/60Hz)",
                "Parallel Capability: Supports parallel operation of up to 6 units (3 or more units can be configured for a three-phase system)",
                "Max. Efficiency: 97.6% (EU efficiency around 97.2%)",
                "Transfer Time: <10ms seamless transfer during grid failure (UPS mode)",
                "Overload Capability: 200% surge overload for 10 seconds in off-grid mode (supports heavy motor, air conditioner, and water pump startups)",
                "Protection & Design: IP65 dust and water resistance rating, weight around 19.2 kg – 20 kg, and a 5-year manufacturer warranty.",
                "Communication: RS485, CAN, USB, Wi-Fi/GPRS options, and dry contact"
            ],
            whatsappMsg: "SRNE 6kW (6000W) Single-phase Hybrid Solar Inverter"
        },

        {id: "p71", pageUrl: "products/srne-10kw-on.html",
            name: "SRNE 10kW (10000W) Single-phase Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "Off-grid Inverters"],
            price: 13000,
            stock: true,
            mainImg: "images/srne-10kw-off.png",
            thumbnails: ["images/srne-10kw-off-1.png", "images/srne-10kw-off-2.png", "images/srne-10kw-off-3.png"],
            description: "A 10,000W (10 kW) single-phase hybrid solar storage inverter designed for efficient power conversion in off-grid solar power systems.",
            specs: [
                "AC Output: 10,000W rated output (pure sine wave, 230Vac), max peak power of 15,000W to 20,000VA",
                "Battery Support: 48Vdc nominal (operating range 40–60Vdc), supports Li-ion, lead-acid, and user-defined batteries",
                "MPPT Solar Charge Controller: Dual MPPTs with up to 200A max charge current",
                "PV Input: Max array of 5,500W + 5,500W, max input current of 22A + 22A, and max Voc of 500Vdc (125–425Vdc MPPT voltage range)",
                "Parallel Capability: Supports parallel operation of up to 6 units (scaling up to 60 kW)",
                "Efficiency & Switch Time: 99.9% MPPT efficiency, 92% inverter efficiency, and a 10ms switch time",
                "Communication & Monitoring: RS485, CAN, USB, and dry contacts, with optional Wi-Fi or GPRS connectivity",  
                "Physical & Environmental: IP20 indoor rating, dimensions of 620 x 445 x 130 mm, weight of 27 kg, operating temperature of -10°C to 55°C, and a 2-year warranty"
            ],
            whatsappMsg: "SRNE 10kW (10000W) Single-phase Hybrid Solar Inverter"
        },

        {id: "p72", pageUrl: "products/srne-12kw-off.html",
            name: "SRNE 12kW (12000W) Three-phase Off-grid Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "Off-grid Inverters"],
            price: 15000,
            stock: true,
            mainImg: "images/srne-12kw-off.png",
            thumbnails: ["images/srne-12kw-off-1.png", "images/srne-12kw-off-2.png", "images/srne-12kw-off-3.png"],
            description: "An industrial-grade, 12 kW three-phase hybrid solar storage inverter designed to manage solar inputs, grid/generator power, and battery banks simultaneously. Built primarily for regions with unstable grids or complete off-grid requirements, it serves as an all-in-one energy management system for larger residential properties, workshops, and commercial facilities",
            specs: [
                "Rated Output Power: 12,000 W (12 kW)",
                "Rated Output Voltage: 230/400 Vac (Three-phase, 50Hz/60Hz)",
                "Battery System: 48Vdc nominal (operating range: 40–60Vdc), compatible with lead-acid and lithium-ion batteries",
                "Peak / Max Output Power: 24,000 VA",
                "Output Type: Three-phase pure sine wave (230/400Vac rated)",
                "Battery System: 48Vdc (operating range: 40–60Vdc), supporting lead-acid and lithium-ion batteries with dual activation",
                "PV / Solar Input: Dual MPPT controllers, 99.9% MPPT efficiency, 800V max open-circuit voltage (Voc), and up to 22A per string",
                "Max Hybrid Charging Current: 260A",
                "Parallel Capability: Supports parallel operation of up to 6 units",
                "Protection & Rating: IP20 indoor rating; extensive electrical and thermal protections",
                "Communication: RS485, CAN (for BMS), USB, and Wi-Fi options"
            ],
            whatsappMsg: "SRNE 12kW (12000W) Three-phase Off-grid Hybrid Solar Inverter"
        },

        {id: "p73", pageUrl: "products/srne-12kw-3ph.html",
            name: "SRNE 12kW (12000W) Three-phase On/Off-grid Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 24000,
            stock: true,
            mainImg: "images/12kw-srne-1.png",
            thumbnails: ["images/12kw-srne-2.png", "images/12kw-srne-3.jpg"],
            description: "A high-performance 12kW, 48V Three-Phase Low-Voltage Hybrid Solar Inverter designed for large residential, light commercial, or industrial applications.",
            specs: [
                "Rated Output Power: 12,000 W (12 kW)",
                "Max. Peak Power: 24,000 VA",
                "Output Type: 230/400 Vac three-phase pure sine wave",
                "Battery Compatibility: 48V Li-ion and Lead-Acid batteries (Voltage range: 40–60 Vdc)",
                "Charging / Discharge Currents: Max. grid/generator charging current up to 120A; max. discharge current up to 260A",
                "MPPT Trackers: 2 independent MPPT ports with 99.9% MPPT efficiency",
                "Protection & Build: IP65 outdoor/indoor protection rating",
                "Parallel Operation: Supports parallel expansion for up to 6 units",
                "Communication: RS485, CAN, USB, and Dry Contact ports",
                "Dimensions & Weight: 670 x 440 x 240 mm; weighs 39 kg"
            ],
            whatsappMsg: "SRNE 12kW (12000W) Three-phase On/Off-grid Hybrid Solar Inverter"
        },

        {id: "p74", pageUrl: "products/srne-16kw-3ph.html",
            name: "SRNE 16kW (16000W) Three-phase Off-grid Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "Off-grid Inverters"],
            price: 25000,
            stock: true,
            mainImg: "images/16kw-srne.png",
            thumbnails: ["images/16kw-srne-1.png","images/16kw-srne-2.png","images/16kw-srne-3.png"],
            description: "A heavy-duty, commercial-grade 16kW three-phase off-grid solar storage inverter. It is designed as an all-in-one management unit that unifies solar power generation, utility/generator grid charging, and battery energy storage into a single high-capacity device",
            specs: [
                "Rated Output Power: 16 kW (17.6 kVA max)",
                "Output Voltage: Three-phase 230/400Vac (50/60Hz)",
                "Battery Platform: 48Vdc (operating range: 40–60V)",
                "Charge/Discharge Current: Up to 360A",
                "PV Input (Solar):",
                "	• Max PV Input Voltage: 1000V",
                "	• MPPT Voltage Window: 160–800V",
                "	• Number of MPPTs: 2 independent MPPTs",
                "	• Max Efficiency: 97.6% (MPPT efficiency >99.9%)",
                "Physical & Environmental:",
                "Dimensions: 593.4 x 803.4 x 215 mm",
                "Weight: 50 kg",
                "Protection Rating: IP20 (indoor installation)",
                "Operating Temperature: -10°C to 55°C",
                "Core Features",
                "Parallel Capability: Expandable by connecting up to 6 units in parallel to form a system up to 120 kW.",
                "Overload Support: Up to 150% single-phase overload capability.",
                "Connectivity & Monitoring: Features RS485, CAN, USB, and Wi-Fi, and is compatible with monitoring tools like Solar Assistant.",
                "Applications: Designed for large off-grid homes, rural compounds, commercial sites, and uneven three-phase loads."
            ],
            whatsappMsg: "SRNE 16kW (16000W) Three-phase Off-grid Hybrid Solar Inverter"
        },

        {id: "p75", pageUrl: "products/srne-20kw-3ph.html",
            name: "SRNE 20kW (20000W) Three-phase Off-grid Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "Off-grid Inverters"],
            price: 28000,
            stock: true,
            mainImg: "images/16kw-srne.png",
            thumbnails: ["images/16kw-srne-1.png","images/16kw-srne-2.png","images/16kw-srne-3.png"],
            description: "A heavy-duty, commercial-grade 20kW three-phase off-grid solar storage inverter. It is designed as an all-in-one management unit that unifies solar power generation, utility/generator grid charging, and battery energy storage into a single high-capacity device",
            specs: [
                "Rated AC Output Power: 20,000 W (20 kW)",
                "Max AC Output Power: 22,000 VA",
                "Rated AC Output Current: 29.0 A",
                "Rated Output Frequency: 50/60 Hz (Three-Phase)",
                "Battery Voltage Range: 48 Vdc (40–60 Vdc operating range)",
                "PV Input / MPPT: 2+2 MPPT (or independent tracking setup), max efficiency up to 97.6%)",
                "Parallel Capability: Supports parallel operation of up to 6 units (totaling up to 120 kW)",
                "Communication: RS485, CAN, USB, and Wi-Fi",
                "Physical Dimensions: 593.4 × 803.4 × 215 mm",
                "Weight: 50 kg",
                "Ingress Protection: IP20 (indoor installation)"
            ],
            whatsappMsg: "SRNE 20kW (20000W) Three-phase Off-grid Hybrid Solar Inverter"
        },

        {id: "p76", pageUrl: "products/srne-16kw-3ph-on.html",
            name: "SRNE 16kW (16000W) Three-phase On/Off-grid Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 35000,
            stock: true,
            mainImg: "images/srne-16-20kw-on.png",
            thumbnails: ["images/srne-16-20kw-on-1.png","images/srne-16-20kw-on-2.png"],
            description: "A commercial and high-capacity residential three-phase low-voltage hybrid solar inverter designed to manage solar PV generation, 48V battery storage, utility grids, and diesel generator inputs simultaneously.",
            specs: [
                "Rated Output Power: 16,000W (16 kW)",
                "Battery Voltage: 48VDC (supports lead-acid and lithium batteries)",
                "Max PV Array Power: 24,000W (24 kW)",
                "MPPT Trackers: 3 independent MPPT tracks",
                "Max MPPT Charging Current: 300A",
                "AC Output: Three-phase pure sine wave (200–240Vac phase / 350–415V line)",
                "Parallel Capability: Supports parallel operation for 1 to 9 units",
                "Protection Rating: IP65",
                "Weight & Warranty: 60 kg with a 5-year warranty",
                "Additional Features: 150% single-phase unbalanced-load tolerance, dual battery input ports, and AFCI/GFCI protections."
            ],
            whatsappMsg: "SRNE 16kW (16000W) Three-phase Off-grid Hybrid Solar Inverter"
        },

        {id: "p77", pageUrl: "products/srne-20kw-3ph-on.html",
            name: "SRNE 20kW (20000W) Three-phase On/Off-grid Hybrid Solar Inverter",
            category: "Inverters", "subcategory": ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 37000,
            stock: true,
            mainImg: "images/srne-16-20kw-on.png",
            thumbnails: ["images/srne-16-20kw-on-1.png","images/srne-16-20kw-on-2.png"],
            description: "A commercial and high-capacity residential three-phase low-voltage hybrid solar inverter designed to manage solar PV generation, 48V battery storage, utility grids, and diesel generator inputs simultaneously.",
            specs: [
                "Rated Output Power: 20,000W (Max. peak power: 40,000VA)",
                "Output Type: Three-phase pure sine wave (230/400Vac)",
                "Battery Compatibility: 48V lead-acid and lithium batteries (operating range: 40–60Vdc)",
                "MPPT Channels: 3 independent MPPT ports (Max. PV input power: 30,000W; up to 1000V, 26A)",
                "Efficiency: Up to 97% max efficiency",
                "Parallel Capability: Supports parallel operation for up to 9 units",
                "Protection & Build: IP65 outdoor waterproof rating, AFCI, GFCI, anti-islanding, and Type II surge protection",
                "Weight & Warranty: 60 kg with a 5-year warranty"
            ],
            whatsappMsg: "SRNE 20kW (20000W) Three-phase On/Off-grid Hybrid Solar Inverter"
        },

        {id: "p78", pageUrl: "products/srne-all-in-one-3kw.html",
            name: "SRNE all-in-one 3kW low-voltage solar storage",
            category: ["Power Stations","Inverters"],
            price: 11500,
            stock: true,
            mainImg: "images/3k-all-in-1-1.png",
            thumbnails: ["images/3k-all-in-1-3.png","images/3k-all-in-1-2.png"],
            description: "An indoor, plug-and-play all-in-one low-voltage hybrid solar storage system designed for residential backup, small commercial applications, and off-grid remote power solutions. It combines a pure sine wave hybrid inverter, an MPPT solar charge controller, and a high-performance lithium battery into a single mobile cabinet.",
            specs: [
                "Rated Output Power: 2,500W to 3,000W",
                "Peak / Boost Power: Up to 5,000VA to 6,000VA peak",
                "Output Voltage: 230Vac pure sine wave (50/60Hz)",
                "Battery Energy / Capacity: 2.56kWh LiFePO4 (Lithium Iron Phosphate) battery (25.6V / 100Ah)",
                "Solar / PV Charging (MPPT): Max PV input power up to 1,500W (max 108V open circuit, 60A max MPPT current)",
                "AC / Grid Charging: Fast hybrid PV/AC charging (full charge in under 1 hour) with up to 1,500W max AC charge power",
                "Bypass Function: Automatic/manual power switching (<10ms), supporting manual bypass switching up to 5,000W and a 30A bypass overload current",
                "Physical & Environmental: IP20 indoor-rated, operating temperature of -10°C to 45°C, low noise (≤40dB), and weighing around 34.5kg to 40kg",
                "Features: Integrated modular BMS, LCD interface, RS485/CAN communication, USB/Type-C fast charging ports, and DC5521 outputs"
            ],
            whatsappMsg: "SRNE 3kW (3000W) Low-Voltage Hybrid Solar Storage System"
        },

        {id: "p79", pageUrl: "products/srne-24v-batt.html",
            name: "SRNE 24V 100Ah LiFePO4 Battery Module",
            category: "Batteries", subcategory: "Lithium Batteries",
            price: 7000,
            stock: true,
            mainImg: "images/srne-12-200.jpg",
            thumbnails: ["images/srne-12-200-1.jpg","images/srne-12-200-2.jpg"],
            description: "A 2.56kWh wall-mounted Lithium Iron Phosphate (LiFePO4) battery module designed for residential solar energy storage. It provides high energy density, a compact footprint, and advanced communication capabilities to easily pair with off-grid or hybrid solar inverters.",
            specs: [
                "Battery Type: LiFePO4 (LFP)",
                "Rated Voltage: 25.6V",
                "Rated Capacity: 100Ah",
                "Battery Energy: 2.56kWh",
                "Cycling Lifespan: 6,000 cycles (at 80% DOD, 0.2C, 25°C)",
                "Weight: 23kg",
                "Parallel Capability: Supports 1 to 4 units in parallel",
                "Communication: CAN, RS485, USB, standard Bluetooth, and optional Tuya WiFi (2.4G)",
                "Protection Rating: IP30 (natural cooling)",
                "Operating Temperature: 0–45°C for charging, -10–45°C for discharging"
            ],
            whatsappMsg: "SRNE 24V 100Ah LiFePO4 Battery Module"
        },

        {id: "p80", pageUrl: "products/srne-51-2v-batt.html",
            name: "SRNE 51.2V 100Ah (SR-EOC05B-UL) LiFePO4 Battery Module",
            category: "Batteries", subcategory: "Lithium Batteries",
            price: 11500,
            stock: true,
            mainImg: "images/srne-5kwh.png",
            description: "A high-performance, low-voltage lithium iron phosphate (LiFePO4) solar storage battery designed for modern residential and light commercial energy systems.",
            specs: [
                "• Battery Type: LFP (Lithium Iron Phosphate)",
                "Rated Voltage: 51.2V",
                "Rated Capacity: 100Ah",
                "Rated Energy: 5.12kWh",
                "Max Charging / Discharging Current: 50A (Standard) / 100A (Max)",
                "Peak Current: 120A (3s)",
                "Max Charging Voltage: 57.6V",
                "Over Discharge Voltage: 44.8V",
                "Lifespan: 6,000 cycles (at 80% DOD, 0.2C, 25°C)",
                "Scalability / Parallel: Up to 16 units in parallel",
                "Communication Ports: CAN, RS485, USB",
                "IP Rating: IP30",
                "Dimensions & Weight: 580 × 440 × 140 mm, 45 kg"
            ],
            whatsappMsg: "SRNE 51.2V 100Ah (SR-EOC05B-UL) LiFePO4 Battery Module"
        },

        {id: "p81", pageUrl: "products/SR-EOS10B.html",
            name: "SRNE 51.2V 200Ah (SR-EOS10B) LiFePO4 Battery Module",
            category: "Batteries", subcategory: "Lithium Batteries",
            price: 26000,
            stock: true,
            mainImg: "images/SR-EOS10B-1.png",
            description: "A high-capacity, low-voltage lithium iron phosphate (LFP) wall-mounted energy storage battery designed for residential solar systems and backup power applications.",
            specs: [
                "Rated Voltage: 51.2V",
                "Rated Capacity: 200Ah",
                "Battery Energy: 10.24kWh",
                "Battery Type: LFP (LiFePO4)",
                "Lifespan: 6,000 cycles",
                "Design Life: 20 years",
                "Weight & Dimensions: 88 kg | 620 x 205 x 1014 mm",
                "Protection Rating: IP65 (indoor and outdoor installation)",

                "Performance & Scaling",

                "Charge/Discharge Current: 100A standard / 150A max charge; 100A standard / 200A max discharge",
                "Parallel Scalability: Supports connecting up to 16 units in parallel (expanding up to 163.84kWh)",
                "Monitoring & Display: Built-in LCD screen, Wi-Fi, and Bluetooth app monitoring",
                "Communication: CAN, RS485, and USB interfaces",
                "Inverter Compatibility: Compatible with major inverter brands including Deye, Growatt, Sunsynk, Sol-Ark, Goodwe, and "
            ],
            whatsappMsg: "SRNE 51.2V 200Ah (SR-EOS10B) LiFePO4 Battery Module"
        },

        {id: "p82", pageUrl: "products/ivgm5048.html",
            name: "Felicitysolar IVGM5048 5kW Solar hybrid Inverter",
            category: "Inverters", subcategory: ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 12000,
            stock: true,
            mainImg: "images/IVGM5048-1.png",
            thumbnails: ["images/IVGM5048-2.png","images/IVGM5048-3.png"],
            description: "The Felicitysolar IVGM5048 is an all-in-one 5kW (5,000W / 5,000VA), 48V low-voltage hybrid solar inverter engineered to manage solar power, battery storage, grid electricity, and backup generators in a single weather-resistant unit.",
            specs: [
                "Rated AC Output Power: 5,000W / 5,000VA (230Vac nominal, 50/60Hz)",
                "Battery System: 48V (40V–60V operating range), compatible with Li-Ion and lead-acid batteries; max 100A charge/discharge current (5,000W max)",
                "Solar PV Input: Up to 6,500W max recommended PV power; 550V max PV voltage; 100V–500V MPPT voltage range (200V–500V for full load) with 2 MPPT trackers",
                "Efficiency: Up to 97.6% max efficiency, 97.0% Euro efficiency, and 99.9% MPPT efficiency",
                "Switching & Expansion: <20ms seamless automatic transfer switching; supports parallel expansion and AC coupling/generator support",
                "Enclosure & Environment: IP65-rated wall-mounted design with natural cooling; operates from -25°C to 60°C (derating above 45°C)",
                "Monitoring & Comms: LCD + LED display with WiFi/GPRS monitoring; RS232, RS485, and CAN BMS communication"
            ],
            whatsappMsg: "Felicitysolar IVGM5048 5kW Solar hybrid Inverter"
        },

        {id: "p83", pageUrl: "products/ivgm6048.html",
            name: "Felicitysolar IVGM6048 6kW Solar hybrid Inverter",
            category: "Inverters", subcategory: ["Hybrid Inverters", "On/Off-grid Inverters"],
            price: 13500,
            stock: true,
            mainImg: "images/IVGM5048-1.png",
            thumbnails: ["images/IVGM5048-2.png","images/IVGM5048-3.png","images/IVGM5048-4.png"],
            description: "The Felicitysolar IVGM6048 is an all-in-one 6kW (6,000W / 6,000VA), 48V low-voltage hybrid solar inverter engineered to manage solar power, battery storage, grid electricity, and backup generators in a single weather-resistant unit.",
            specs: [
                "Capacity & Battery: 6 kW / 6 kVA output with a 48V nominal battery system and up to 100A max charging/discharging current.",
                "Inverter Type: Hybrid inverter (supports solar, battery, grid, and diesel generator energy storage with AC coupling retrofit support).",
                "Output & Switching: Pure sine wave output at 50/60 Hz with <20 ms seamless switching.",
                "Cooling & Protection: Intelligent air cooling and IP65 protection rating.",
                "Monitoring & Expansion: Supports Wi-Fi real-time monitoring and parallel expansion of up to 6 units."
            ],
            whatsappMsg: "Felicitysolar IVGM6048 6kW Solar hybrid Inverter"
        },

        {id: "p84", pageUrl: "products/fla48500.html",
            name: "Felicitysolar FLA48500 25kWh lithium battery",
            category: "Batteries", subcategory: "Lithium Batteries",
            price: 47000,
            stock: true,
            mainImg: "images/FLA48500-1.png",
            thumbnails: ["images/FLA48500-2.png","images/FLA48500-3.png","images/FLA48500-4.png","images/FLA48500-5.png"],
            description: "The Felicitysolar FLA48500 is a heavy-duty, floor-mounted 25kWh lithium iron phosphate (LiFePO4) battery system engineered for whole-home energy storage, commercial facilities, and off-grid solar installations.",
            specs: [
                "Battery Chemistry & Capacity: LiFePO4, 25kWh nominal/usable energy (500Ah)",
                "Voltage: 51.2V nominal; 44.8–57.6V operating range.",
                "Charge / Discharge Power & Current: Recommended ≤200A (≤10,000W); peak up to 300A (15,000W) for 15 seconds.",
                "Depth of Discharge (DOD) & Cycle Life: ≥95% DOD; ≥6,000 cycles (at 0.2C, 25°C, 80% DOD).",
                "Scalability: Up to 15 units in parallel for a maximum capacity of 375kWh (series connection is not allowed).",
                "Protection & Monitoring: Built-in smart BMS, breaker, and fuse; IP21 indoor ingress protection; LCD and LED indicators; RS485 and CAN communication.",
                "Physical & Environmental: 718 × 380 × 990 mm (net weight 218 kg, gross weight 248 kg); charging 0°C to 55°C, discharging -20°C to 60°C."
            ],
            whatsappMsg: "Felicitysolar FLA48500 25kWh lithium battery"
        },

        {id: "p85", pageUrl: "products/fla48300.html",
            name: "Felicitysolar FLA48300 15kWh lithium battery",
            category: "Batteries", subcategory: "Lithium Batteries",
            price: 27000,
            stock: true,
            mainImg: "images/FLA48300-1.png",
            thumbnails: ["images/FLA48300-2.png","images/FLA48300-3.png"],
            description: "The Felicitysolar FLA48300 is a floor-mounted 15kWh lithium iron phosphate (LiFePO4) battery system engineered for whole-home energy storage, commercial facilities, and off-grid solar installations.",
            specs: [
                "Nominal Capacity: 15 kWh (300 Ah) at 51.2 V nominal (44.8–57.6 V operating range)",
                "Battery Chemistry: LiFePO4 with ≥95% depth of discharge (DoD)",
                "Charge / Discharge Power: ≤7,500 W recommended; up to 10,000 W max (15s)",
                "Lifespan & Warranty: ≥6,000 cycles (at 0.2C, 25°C, 80% DoD) and a 7-year manufacturer warranty",
                "Scalability: Up to 15 parallel units (up to 225 kWh total)",
                "Physical & Protection: Floor-mounted (or movable floor-mounted), 135 kg net weight, 480 × 1100 × 300 mm dimensions, IP21 rating",
                "Monitoring & Safety: Built-in smart BMS, breaker, fuse, LCD display, built-in Wi-Fi monitoring, and CAN/RS485 communication"
            ],
            whatsappMsg: "Felicitysolar FLA48300 15kWh lithium battery"
        },

        {
            id: "p142",
            pageUrl: "products/12kw-solar-system-package.html",
            name: "EVS Silver (Standard) 12kW Solar Package",
            category: "EVS Regular",
            subcategory: "EVS Silver (Standard)",
            price: 98000,
            stock: true,
            mainImg: "images/12kw-solar-package.png",
            thumbnails: [],
            description: "The EVS Silver (Standard) is a complete hybrid solar package for homes and businesses. It includes 20 × 620 W solar panels (12.4 kWp), one 12 kW hybrid inverter, one 16 kWh LiFePO₄ battery and the required system accessories. Package price is GH₵98,000 and includes installation; delivery is excluded.",
            specs: [
                "Solar array: 20 × 620 W panels, 12.4 kWp total",
                "Hybrid inverter: 1 × 12 kW",
                "Battery storage: 1 × 16 kWh lithium iron phosphate (LiFePO₄)",
                "Included: all required system accessories and professional installation",
                "Delivery: excluded from the package price"
            ],
            detailSections: [
                {
                    heading: "A complete hybrid solar system",
                    paragraphs: [
                        "This package combines a 12.4 kWp solar array with a 12 kW hybrid inverter and 16 kWh of LiFePO₄ battery storage. The panel array can serve daytime loads and charge the battery when sunlight is available; stored energy can support selected loads after sunset or during an outage.",
                        "The package is designed for homes and small businesses that need to operate several appliances together while reducing reliance on grid or generator power. Actual solar production and savings depend on site conditions, shading, installation design and how energy is used."
                    ]
                },
                {
                    heading: "Package benefits",
                    items: [
                        "20 × 620 W panels provide a 12.4 kWp solar array for daytime generation and battery charging.",
                        "The 12 kW inverter can supply combined running loads up to its rated output, subject to the selected inverter's phase, surge capability and installation design.",
                        "The 16 kWh LiFePO₄ battery stores energy for evening use and backup during grid interruptions.",
                        "A hybrid design coordinates solar, battery storage and mains supply where configured.",
                        "Required system accessories and professional installation are included in the package price."
                    ]
                },
                {
                    heading: "Appliances it can run together",
                    paragraphs: [
                        "The inverter can support combinations of refrigerators, lights, televisions, fans, computers, air conditioners, washing machines and water pumps when their combined running demand stays within the 12 kW inverter rating. High-power appliances and motor start-up surges can use capacity quickly, so check each appliance nameplate and the inverter's surge rating before combining loads."
                    ],
                    table: {
                        headings: ["Illustrative simultaneous load mix", "Approx. average load", "Battery-only estimate"],
                        rows: [
                            ["Refrigerator, 2 TVs, 8 LED lights, 4 fans, router and laptop", "≈ 1 kW", "≈ 12.8 hours"],
                            ["One 1.5 hp AC, refrigerator, TV, lights, 3 fans and small electronics", "≈ 3 kW", "≈ 4.3 hours"],
                            ["Two 1.5 hp ACs, refrigerator, lighting, TV, fans and a small water pump", "≈ 6 kW", "≈ 2.1 hours"],
                            ["Several ACs with kitchen or laundry appliances and everyday loads", "≈ 9 kW", "≈ 1.4 hours"]
                        ]
                    }
                },
                {
                    heading: "Estimated battery duration",
                    paragraphs: [
                        "Runtime estimates use approximately 80% of the 16 kWh battery capacity as energy available to AC loads (about 12.8 kWh after reserve and conversion allowance), with no solar charging during the estimate. Actual duration varies with appliance nameplate power, cycling, start-up surges, battery settings and age. Daytime solar production can extend operation, but output changes with sunlight, roof direction, shading and weather."
                    ],
                    table: {
                        headings: ["Average combined load", "Estimated battery duration"],
                        rows: [
                            ["1 kW", "≈ 12.8 hours"],
                            ["2 kW", "≈ 6.4 hours"],
                            ["4 kW", "≈ 3.2 hours"],
                            ["6 kW", "≈ 2.1 hours"],
                            ["8 kW", "≈ 1.6 hours"],
                            ["10 kW", "≈ 1.3 hours"]
                        ]
                    }
                },
                {
                    heading: "Price and what is included",
                    paragraphs: [
                        "The package price is GH₵98,000. It includes the listed solar panels, hybrid inverter, LiFePO₄ battery, all required system accessories and installation. Delivery is not included and is charged separately."
                    ]
                }
            ],
            whatsappMsg: "EVS Silver (Standard) 12kW Solar Package"
        },

        ...(() => {
            const families = {
                xr: ["iPhone XR", "6.1-inch Liquid Retina HD LCD", "A12 Bionic", "12MP Wide", "4G LTE", "images/iphone-xr.png", "https://support.apple.com/en-us/111868"],
                xsmax: ["iPhone XS Max", "6.5-inch Super Retina HD OLED", "A12 Bionic", "Dual 12MP Wide and Telephoto", "4G LTE", "images/iphone-xr.png", "https://support.apple.com/en-gb/111880"],
                i11: ["iPhone 11", "6.1-inch Liquid Retina HD LCD", "A13 Bionic", "Dual 12MP Ultra Wide and Wide", "4G LTE", "images/iphone-11.png", "https://support.apple.com/en-us/111865"],
                i11pro: ["iPhone 11 Pro", "5.8-inch Super Retina XDR OLED", "A13 Bionic", "Triple 12MP Ultra Wide, Wide and Telephoto", "4G LTE", "images/iphone-11.png", "https://support.apple.com/en-us/111879"],
                i11pm: ["iPhone 11 Pro Max", "6.5-inch Super Retina XDR OLED", "A13 Bionic", "Triple 12MP Ultra Wide, Wide and Telephoto", "4G LTE", "images/iphone-11.png", "https://support.apple.com/en-us/108044"],
                i12mini: ["iPhone 12 mini", "5.4-inch Super Retina XDR OLED", "A14 Bionic", "Dual 12MP Wide and Ultra Wide", "5G", "images/iphone-12.png", "https://support.apple.com/en-us/111877"],
                i12: ["iPhone 12", "6.1-inch Super Retina XDR OLED", "A14 Bionic", "Dual 12MP Main and Ultra Wide", "5G", "images/iphone-12.png", "https://support.apple.com/en-us/111876"],
                i12pro: ["iPhone 12 Pro", "6.1-inch Super Retina XDR OLED", "A14 Bionic", "Triple 12MP camera system with LiDAR", "5G", "images/iphone-12.png", "https://support.apple.com/en-us/108044"],
                i12pm: ["iPhone 12 Pro Max", "6.7-inch Super Retina XDR OLED", "A14 Bionic", "Triple 12MP camera system with LiDAR", "5G", "images/iphone-12.png", "https://support.apple.com/en-us/111874"],
                i13: ["iPhone 13", "6.1-inch Super Retina XDR OLED", "A15 Bionic", "Dual 12MP Main and Ultra Wide", "5G", "images/iphone-13.png", "https://support.apple.com/en-us/111872"],
                i13pro: ["iPhone 13 Pro", "6.1-inch Super Retina XDR OLED with ProMotion", "A15 Bionic", "Triple 12MP camera system with LiDAR", "5G", "images/iphone-13.png", "https://support.apple.com/en-us/108044"],
                i13pm: ["iPhone 13 Pro Max", "6.7-inch Super Retina XDR OLED with ProMotion", "A15 Bionic", "Triple 12MP camera system with LiDAR", "5G", "images/iphone-13.png", "https://support.apple.com/en-us/108044"],
                i14: ["iPhone 14", "6.1-inch Super Retina XDR OLED", "A15 Bionic", "Dual 12MP Main and Ultra Wide", "5G", "images/iphone-14.png", "https://support.apple.com/en-us/111850"],
                i14plus: ["iPhone 14 Plus", "6.7-inch Super Retina XDR OLED", "A15 Bionic", "Dual 12MP Main and Ultra Wide", "5G", "images/iphone-14.png", "https://support.apple.com/en-us/108044"],
                i14pro: ["iPhone 14 Pro", "6.1-inch Super Retina XDR OLED with ProMotion", "A16 Bionic", "48MP Main, 12MP Ultra Wide and 12MP Telephoto", "5G", "images/iphone-14.png", "https://support.apple.com/en-us/108044"],
                i14pm: ["iPhone 14 Pro Max", "6.7-inch Super Retina XDR OLED with ProMotion", "A16 Bionic", "48MP Main, 12MP Ultra Wide and 12MP Telephoto", "5G", "images/iphone-14.png", "https://support.apple.com/en-us/108044"],
                i15: ["iPhone 15", "6.1-inch Super Retina XDR OLED with Dynamic Island", "A16 Bionic", "48MP Main and 12MP Ultra Wide", "5G; USB-C", "images/iphone-15.png", "https://support.apple.com/en-us/111831"],
                i15plus: ["iPhone 15 Plus", "6.7-inch Super Retina XDR OLED with Dynamic Island", "A16 Bionic", "48MP Main and 12MP Ultra Wide", "5G; USB-C", "images/iphone-15.png", "https://support.apple.com/en-us/108044"],
                i15pro: ["iPhone 15 Pro", "6.1-inch Super Retina XDR OLED with ProMotion", "A17 Pro", "48MP Main, 12MP Ultra Wide and Telephoto", "5G; USB-C", "images/iphone-15.png", "https://support.apple.com/en-us/108044"],
                i15pm: ["iPhone 15 Pro Max", "6.7-inch Super Retina XDR OLED with ProMotion", "A17 Pro", "48MP Main, 12MP Ultra Wide and 5x Telephoto", "5G; USB-C", "images/iphone-15.png", "https://support.apple.com/en-us/111828"],
                i16: ["iPhone 16", "6.1-inch Super Retina XDR OLED with Dynamic Island", "A18", "48MP Fusion Main and 12MP Ultra Wide", "5G; USB-C", "images/iphone-16.png", "https://support.apple.com/en-us/121029"],
                i16plus: ["iPhone 16 Plus", "6.7-inch Super Retina XDR OLED with Dynamic Island", "A18", "48MP Fusion Main and 12MP Ultra Wide", "5G; USB-C", "images/iphone-16.png", "https://support.apple.com/en-us/108044"],
                i16pro: ["iPhone 16 Pro", "6.3-inch Super Retina XDR OLED with ProMotion", "A18 Pro", "48MP Main, 48MP Ultra Wide and 12MP 5x Telephoto", "5G; USB-C", "images/iphone-16.png", "https://support.apple.com/en-us/121031"],
                i16pm: ["iPhone 16 Pro Max", "6.9-inch Super Retina XDR OLED with ProMotion", "A18 Pro", "48MP Main, 48MP Ultra Wide and 12MP 5x Telephoto", "5G; USB-C", "images/iphone-16.png", "https://support.apple.com/en-us/121032"],
                i17: ["iPhone 17", "6.3-inch Super Retina XDR OLED with ProMotion", "A19", "48MP dual Fusion camera system", "5G; USB-C", "images/iphone-17.png", "https://support.apple.com/en-us/125089"],
                i17air: ["iPhone 17 Air", "6.5-inch Super Retina XDR OLED", "A19 Pro", "48MP Fusion Main", "5G; USB-C", "images/iphone-17.png", "https://support.apple.com/en-ie/125092"],
                i17pro: ["iPhone 17 Pro", "6.3-inch Super Retina XDR OLED with ProMotion", "A19 Pro", "48MP Pro Fusion camera system", "5G; USB-C", "images/iphone-17.png", "https://support.apple.com/en-us/108044"],
                i17pm: ["iPhone 17 Pro Max", "6.9-inch Super Retina XDR OLED with ProMotion", "A19 Pro", "48MP Pro Fusion camera system", "5G; USB-C", "images/iphone-17.png", "https://support.apple.com/en-us/108044"],
                i18pro: ["iPhone 18 Pro", "6.3-inch Super Retina XDR OLED with ProMotion", "A20 Pro", "48MP Pro Fusion camera system", "5G; USB-C; eSIM only", "images/iphone-18-pro-max.jpg", "https://www.apple.com/iphone-18-pro/specs/"],
                i18pm: ["iPhone 18 Pro Max", "6.9-inch Super Retina XDR OLED with ProMotion", "A20 Pro", "48MP Pro Fusion camera system", "5G; USB-C; eSIM only", "images/iphone-18-pro-max.jpg", "https://support.apple.com/en-lamr/148591"]
            };
            const variants = [
                ["p86","xr","64GB",1850,"used","iphone-xr-uk-used"], ["p95","xr","128GB",2100,"used"],
                ["p96","xsmax","64GB",2000,"used"], ["p97","xsmax","256GB",2500,"used"],
                ["p87","i11","64GB",2250,"used","iphone-11-uk-used"], ["p98","i11","128GB",2500,"used"], ["p99","i11","256GB",3000,"used"],
                ["p100","i11pro","64GB",2900,"used"], ["p101","i11pro","256GB",3200,"used"],
                ["p102","i11pm","64GB",2800,"used"], ["p103","i11pm","256GB",3500,"used"],
                ["p104","i12mini","64GB",2200,"used"], ["p105","i12mini","128GB",2500,"used"],
                ["p88","i12","64GB",2700,"used","iphone-12-uk-used"], ["p106","i12","128GB",3000,"used"],
                ["p107","i12pro","128GB",3500,"used"], ["p108","i12pro","256GB",3700,"used"],
                ["p109","i12pm","128GB",4500,"used"], ["p110","i12pm","256GB",4700,"used"], ["p111","i12pm","512GB",5000,"used"],
                ["p89","i13","128GB",3600,"used","iphone-13-uk-used"], ["p112","i13","256GB",4000,"used"],
                ["p113","i13pro","128GB",4800,"used"], ["p114","i13pro","256GB",5000,"used"],
                ["p115","i13pm","128GB",5500,"used"], ["p116","i13pm","256GB",6000,"used"],
                ["p90","i14","128GB",4200,"used","iphone-14-uk-used"], ["p117","i14","256GB",4700,"used"],
                ["p118","i14plus","128GB",4900,"used"],
                ["p119","i14pro","128GB",6200,"used"], ["p120","i14pro","256GB",6500,"used"],
                ["p121","i14pm","128GB",7400,"used"], ["p122","i14pm","256GB",7700,"used"],
                ["p91","i15","128GB",6000,"used","iphone-15-uk-used"], ["p123","i15","256GB",6500,"used"],
                ["p124","i15pro","128GB",7500,"used"], ["p125","i15pro","256GB",8500,"used"],
                ["p126","i15pm","256GB",9500,"used"], ["p127","i15pm","512GB",9800,"used"],
                ["p92","i16","128GB",7800,"used","iphone-16-uk-used"], ["p128","i16","256GB",8500,"used"],
                ["p129","i16plus","128GB",8500,"used"], ["p130","i16plus","256GB",9300,"used"],
                ["p131","i16pro","128GB",9500,"used"], ["p132","i16pro","256GB",10500,"used"], ["p133","i16pm","256GB",11500,"used"],
                ["p93","i17","256GB",9200,"used","iphone-17-uk-used"], ["p134","i17air","256GB",10700,"used"],
                ["p135","i17pro","256GB",13500,"used"], ["p136","i17pm","256GB",15000,"used"],
                ["p137","i17","256GB",11500,"new"], ["p138","i17air","256GB",12000,"new"],
                ["p139","i17pm","256GB",17700,"new"], ["p140","i17pm","512GB",19000,"new"],
                ["p141","i18pro","256GB",19000,"new"], ["p94","i18pm","256GB",21000,"new","iphone-18-pro-max-uk-used"]
            ];
            return variants.map(variant => {
                const family = families[variant[1]], condition = variant[4], storage = variant[2];
                const label = condition === "new" ? "Fresh in Box" : "UK Used";
                const modelSlug = family[0].toLowerCase().replace(/^iphone\s+/, "iphone-").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                const slug = variant[5] || (modelSlug + "-" + storage.toLowerCase() + "-" + (condition === "new" ? "fresh-in-box" : "uk-used"));
                const note = condition === "new"
                    ? "Fresh in box."
                    : "UK-used stock; no accessories are included. Cosmetic grade, battery health and colour vary by unit. Confirm the exact unit before ordering.";
                const colourNote = variant[1] === "i18pm" ? " Price depends on colour; confirm the final amount before purchase." : "";
                return {
                    id: variant[0], pageUrl: "products/" + slug + ".html",
                    name: "Apple " + family[0] + " " + storage + " (" + label + ")",
                    brand: "Apple", category: "Electronics", subcategory: "Mobile Phones",
                    condition: condition, price: variant[3], stock: true, mainImg: family[5], thumbnails: [],
                    description: note + " Apple " + family[0] + " with " + storage + " storage." + colourNote,
                    specs: [
                        "Model: " + family[0], "Storage: " + storage, "Condition: " + label + (condition === "used" ? "; unit health and cosmetic grade vary" : ""),
                        "Display: " + family[1], "Chip: " + family[2], "Rear cameras: " + family[3],
                        "Network / connection: " + family[4], "Apple specifications: " + family[6]
                    ],
                    whatsappMsg: label + " Apple " + family[0] + " " + storage
                };
            });
        })(),

    ];

    // Pagination settings
    const ITEMS_PER_PAGE = 20;
    const urlParameters = new URLSearchParams(window.location.search);
    const pageFromUrl = Number.parseInt(urlParameters.get('page') || '1', 10);
    let currentPage = Number.isFinite(pageFromUrl) && pageFromUrl > 0 ? pageFromUrl : 1;
    let currentSearchTerm = (urlParameters.get('q') || urlParameters.get('search') || '').trim();
    let currentCategory = "All";
    let currentCollection = (urlParameters.get("collection") || "solar-products").trim();
    let currentSubcategory = "All";
    let currentSort = "default";
    let currentStock = "all";
    let currentMaxPrice = "";
    let currentWishlistOnly = false;

    const wishlistKey = "ev_wishlist_v1";
    function readStoredValue(key) {
        try { return window.localStorage.getItem(key); }
        catch (error) { return null; }
    }
    function writeStoredValue(key, value) {
        try {
            window.localStorage.setItem(key, value);
            return true;
        } catch (error) {
            return false;
        }
    }
    function getWishlist() {
        try {
            const saved = JSON.parse(readStoredValue(wishlistKey) || "[]");
            return Array.isArray(saved) ? saved : [];
        } catch (error) {
            return [];
        }
    }
    function setWishlist(items) { writeStoredValue(wishlistKey, JSON.stringify(items)); }

    function formatPrice(n) {
        return Number(n || 0).toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function getPricePresentation(product) {
        const currentPrice = Number(product.price) || 0;
        const compareAtPrice = Number(product.compareAtPrice) || 0;
        const isDiscounted = currentPrice > 0 && compareAtPrice > currentPrice;
        const savingsPercent = isDiscounted ? Math.round((compareAtPrice - currentPrice) / compareAtPrice * 100) : 0;
        const promotionLabel = String(product.promotionLabel || (isDiscounted ? 'Sale' : '')).trim();
        return { currentPrice, compareAtPrice, isDiscounted, savingsPercent, promotionLabel };
    }

    function getTaxonomyValues(product, singularKey, pluralKey) {
        const values = [product?.[singularKey], product?.[pluralKey]]
            .flatMap(value => Array.isArray(value) ? value : [value])
            .map(value => String(value || '').trim())
            .filter(Boolean);
        return [...new Set(values)];
    }

    function getProductCategories(product) {
        return getTaxonomyValues(product, 'category', 'categories');
    }

    function getProductSubcategories(product) {
        return getTaxonomyValues(product, 'subcategory', 'subcategories');
    }

    function getProductCategoryPaths(product) {
        const categories = getProductCategories(product);
        const subcategories = getProductSubcategories(product);
        if (!subcategories.length) return categories;
        return categories.flatMap(category => [`${category} > ${subcategories.join(', ')}`]);
    }

    const collectionMatchers = {
        "solar-products": product => !getProductCategories(product).some(value => /electronics/i.test(value)),
        "electronics": product => getProductCategories(product).some(value => /electronics/i.test(value)) || getProductSubcategories(product).some(value => /mobile phones/i.test(value)),
        "solar-packages": product => /kit|package|starter pack|home system|bundle|solar system/i.test([product.name, ...getProductCategories(product), ...getProductSubcategories(product)].join(" ")),
        "electrical-products": product => /electrical|switch|breaker|fuse|ats|distribution board|cable|socket|isolator|surge|protection|meter|wiring|connector/i.test([product.name, ...getProductCategories(product), ...getProductSubcategories(product)].join(" ")),
        "batteries": product => /battery|batteries/i.test([product.name, ...getProductCategories(product), ...getProductSubcategories(product)].join(" ")),
        "lighting-fans": product => /light(ing)?|lamp|fan/i.test([product.name, ...getProductCategories(product), ...getProductSubcategories(product)].join(" "))
    };
    if (!collectionMatchers[currentCollection]) currentCollection = "solar-products";

    function renderCollectionTiles() {
        const wrapper = document.getElementById("shopCollections");
        if (!wrapper) return;
        wrapper.querySelectorAll("[data-collection]").forEach(button => {
            const collection = button.dataset.collection;
            const matches = productsData.filter(product => collectionMatchers[collection]?.(product));
            button.classList.toggle("is-active", collection === currentCollection);
            button.setAttribute("aria-pressed", collection === currentCollection ? "true" : "false");
            const count = button.querySelector("[data-collection-count]");
            if (count) count.textContent = `${matches.length} ${matches.length === 1 ? "product" : "products"}`;
        });
    }

    function renderPriceMarkup(product) {
        const price = getPricePresentation(product);
        return `${price.isDiscounted ? `<span class="price-before">Was GH₵ ${formatPrice(price.compareAtPrice)}</span>` : ''}` +
            `<span class="price-current">GH₵ ${formatPrice(price.currentPrice)}</span>` +
            `${price.isDiscounted && price.savingsPercent > 0 ? `<span class="discount-badge">Save ${price.savingsPercent}%</span>` : ''}` +
            `${price.promotionLabel ? `<span class="promotion-label">${escapeHtml(price.promotionLabel)}</span>` : ''}`;
    }

    function renderProductPagePrice() {
        const productInfo = window.EV_PRODUCT;
        if (!productInfo) return;
        const product = productsData.find(item => item.id === productInfo.id);
        if (!product) return;

        const productPage = document.querySelector('.product');
        const title = productPage?.querySelector('h1');
        const description = title?.nextElementSibling?.matches('p') ? title.nextElementSibling : null;
        const gallery = productPage?.querySelector('.gallery');
        const priceElement = productPage?.querySelector('[data-product-price]');
        const statusElement = productPage?.querySelector('.status');
        const addButton = productPage?.querySelector('[data-product-add]');
        const wishlistButton = productPage?.querySelector('[data-wish]');

        if (title) title.textContent = product.name;
        if (description) description.textContent = product.description || '';
        productPage?.querySelectorAll('[data-product-taxonomy], .product-taxonomy').forEach(element => element.remove());
        const breadcrumbs = productPage?.querySelector('.crumbs');
        if (breadcrumbs?.lastChild?.nodeType === Node.TEXT_NODE) breadcrumbs.lastChild.nodeValue = ` / ${product.name}`;
        if (gallery) {
            const thumbnails = Array.isArray(product.thumbnails)
                ? product.thumbnails
                : (typeof product.thumbnails === 'string' ? [product.thumbnails] : []);
            const images = [...new Set([product.mainImg, ...thumbnails].filter(Boolean))];
            gallery.innerHTML = images.map(src => `<img src="${escapeHtml(productImageUrl(src))}" alt="${escapeHtml(product.name)}" loading="lazy" decoding="async">`).join('');
        }
        if (statusElement) {
            statusElement.textContent = product.stock ? 'In stock' : 'Out of stock';
            statusElement.classList.toggle('out-of-stock', !product.stock);
        }
        if (addButton) {
            addButton.dataset.productAdd = product.id;
            addButton.disabled = !product.stock;
            addButton.textContent = product.stock ? 'Add to cart' : 'Out of stock';
        }
        if (wishlistButton) wishlistButton.dataset.wish = product.id;

        const specificationsHeading = Array.from(productPage?.querySelectorAll('h2') || [])
            .find(heading => heading.textContent.trim().toLowerCase() === 'specifications');
        const specificationsList = specificationsHeading?.nextElementSibling;
        if (specificationsList?.matches('ul, ol')) {
            const specifications = Array.isArray(product.specs) ? product.specs : [];
            specificationsHeading.hidden = specifications.length === 0;
            specificationsList.hidden = specifications.length === 0;
            specificationsList.innerHTML = specifications.map(spec => `<li>${escapeHtml(spec)}</li>`).join('');
        }

        const whatsappLink = productPage?.querySelector('a[href^="https://wa.me/"]');
        if (whatsappLink) whatsappLink.href = `https://wa.me/233249976762?text=${encodeURIComponent(`Hello, I am interested in ${product.whatsappMsg || product.name}`)}`;
        const emailLink = productPage?.querySelector('a.email-enquiry[href^="mailto:"]');
        if (emailLink) {
            emailLink.href = `mailto:info@elitevoltsystems.com?subject=${encodeURIComponent(`Product enquiry - ${product.name}`)}&body=${encodeURIComponent(`Hello EliteVolt Systems,\n\nI am interested in ${product.name}. Please share availability and details.`)}`;
        }

        document.title = `${product.name} | EliteVolt Systems Ghana`;
        const descriptionMeta = document.querySelector('meta[name="description"]');
        if (descriptionMeta) descriptionMeta.content = product.description || product.name;
        setMetaContent('meta[property="og:title"]', document.title);
        setMetaContent('meta[property="og:description"]', product.description || product.name);
        setMetaContent('meta[property="og:image"]', absoluteProductImageUrl(product.mainImg));
        document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
            try {
                const schema = JSON.parse(script.textContent);
                if (schema['@type'] === 'Product') {
                    schema.name = product.name;
                    schema.description = product.description || product.name;
                    schema.sku = product.id;
                    schema.category = getProductCategoryPaths(product).join(' | ');
                    schema.image = [product.mainImg, ...(product.thumbnails || [])].filter(Boolean).map(absoluteProductImageUrl);
                    if (schema.offers) {
                        schema.offers.price = String(product.price);
                        schema.offers.availability = product.stock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock';
                    }
                    script.textContent = JSON.stringify(schema);
                } else if (schema['@type'] === 'BreadcrumbList') {
                    const lastCrumb = schema.itemListElement?.[schema.itemListElement.length - 1];
                    if (lastCrumb) lastCrumb.name = product.name;
                    script.textContent = JSON.stringify(schema);
                }
            } catch (error) {
                // Ignore unrelated or malformed structured data blocks.
            }
        });
        updateRelatedProducts();
        Object.assign(productInfo, {
            name: product.name,
            price: product.price,
            description: product.description,
            image: absoluteProductImageUrl(product.mainImg),
            categories: getProductCategories(product),
            subcategories: getProductSubcategories(product)
        });

        if (!priceElement) return;
        const price = getPricePresentation(product);
        priceElement.classList.toggle('is-discounted', price.isDiscounted);
        priceElement.innerHTML = renderPriceMarkup(product);
    }

    // Generic Meta Pixel event helper. Works immediately once the Meta Pixel
    // ID is set (see META-COMMERCE-SETUP.txt); otherwise events are queued
    // locally so nothing errors and they can still be inspected for testing.
    function trackMetaEvent(eventName, payload) {
        if (typeof window.fbq === "function") {
            window.fbq("track", eventName, payload);
        } else {
            window._eliteVoltMetaEvents = window._eliteVoltMetaEvents || [];
            window._eliteVoltMetaEvents.push({ event: eventName, payload, timestamp: Date.now() });
        }
        window.dispatchEvent(new CustomEvent("elitevolt:" + eventName.toLowerCase(), { detail: payload }));
    }

    function trackMetaAddToCart(product, quantity = 1) {
        const unitPrice = Number(product.price) || 0;
        trackMetaEvent("AddToCart", {
            content_ids: [product.id],
            content_name: product.name,
            content_type: "product",
            content_category: getProductCategoryPaths(product).join(" | "),
            value: unitPrice * quantity,
            currency: "GHS",
            num_items: quantity,
            contents: [{ id: product.id, quantity, item_price: unitPrice }]
        });
    }

    function trackMetaCheckout(items, total) {
        const categories = [...new Set(items.flatMap(item => {
            const product = productsData.find(candidate => candidate.id === item.id);
            return product ? getProductCategoryPaths(product) : [];
        }))];
        trackMetaEvent("InitiateCheckout", {
            content_ids: items.map(i => i.id),
            content_type: "product",
            content_category: categories.join(", "),
            value: total,
            currency: "GHS",
            num_items: items.reduce((sum, i) => sum + i.quantity, 0),
            contents: items.map(i => ({ id: i.id, quantity: i.quantity, item_price: Number(i.price) || 0 }))
        });
    }

    // Cart state
    let cart = [];
    function loadCart() {
        try {
            const saved = JSON.parse(readStoredValue("ev_cart_v4") || "[]");
            cart = Array.isArray(saved) ? saved : [];
        } catch (error) {
            cart = [];
        }
        validateCart();
        updateAllUI();
    }
    function saveCart() { writeStoredValue("ev_cart_v4", JSON.stringify(cart)); }
    function validateCart() {
        let changed = false;
        cart = cart.filter(item => {
            const product = productsData.find(entry => entry.id === item.id);
            if (!product || !product.stock) { changed = true; return false; }
            if (Number(item.price) !== Number(product.price) || item.name !== product.name) {
                item.price = product.price;
                item.name = product.name;
                changed = true;
            }
            return true;
        });
        if (changed) saveCart();
    }

    function addToCart(productId) { 
        const p = productsData.find(pr=> pr.id === productId); 
        if(!p) return; 
        if(!p.stock) { alert(`❌ ${p.name} out of stock`); return; } 
        const exist = cart.find(i=> i.id === productId); 
        if(exist) exist.quantity += 1; 
        else cart.push({ id: p.id, name: p.name, price: p.price, quantity: 1 }); 
        saveCart(); 
        updateAllUI(); 
        trackMetaAddToCart(p, 1);
        showToast(`✓ ${p.name} added`);
    }
    function changeQuantity(id, delta) { 
        const idx = cart.findIndex(i=> i.id === id); 
        if(idx !== -1) { 
            const prodValid = productsData.find(p=> p.id === id && p.stock === true); 
            if(delta > 0 && !prodValid) { cart.splice(idx,1); saveCart(); updateAllUI(); showToast("Removed unavailable"); return; } 
            const newQ = cart[idx].quantity + delta; 
            if(newQ <= 0) cart.splice(idx,1); 
            else cart[idx].quantity = newQ; 
            saveCart(); 
            updateAllUI(); 
        } 
    }

    function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateAllUI();
    showToast("Item removed");
}
    function clearCart() { if(cart.length===0) return; if(confirm("Clear all items?")) { cart = []; saveCart(); updateAllUI(); showToast("Cart cleared"); } }

    // Get filtered products based on search
  function getFilteredProducts() {
    const normalizeSearchText = value => String(value || '').normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const terms = normalizeSearchText(currentSearchTerm).match(/[a-z0-9]+/g) || [];
    let filtered = productsData.filter(product => {
        const searchable = normalizeSearchText([
            product.name, product.id, ...getProductCategories(product), ...getProductSubcategories(product)
        ].join(' '));
        const searchableCompact = searchable.replace(/[^a-z0-9]/g, '');
        const matchesSearch = terms.length === 0 || terms.every(term => {
            const variants = [term];
            if (/[^aeiou]y$/.test(term)) variants.push(term.slice(0, -1) + 'ies');
            else if (term.endsWith('ies')) variants.push(term.slice(0, -3) + 'y');
            else if (term.endsWith('s')) variants.push(term.slice(0, -1));
            else variants.push(term + 's');
            return variants.some(variant => searchable.includes(variant) || searchableCompact.includes(variant));
        });
        const matchesCategory = currentCategory === "All" || getProductCategories(product).includes(currentCategory);
        const matchesSubcategory = currentSubcategory === "All" || getProductSubcategories(product).includes(currentSubcategory);
        const matchesCollection = collectionMatchers[currentCollection]?.(product) ?? true;
        const matchesStock = currentStock === "all" || (currentStock === "in" ? product.stock : !product.stock);
        const maxPrice = Number(currentMaxPrice);
        const matchesPrice = !currentMaxPrice || (!Number.isNaN(maxPrice) && Number(product.price) <= maxPrice);
        const matchesWishlist = !currentWishlistOnly || getWishlist().includes(product.id);
        return matchesCollection && matchesSearch && matchesCategory && matchesSubcategory && matchesStock && matchesPrice && matchesWishlist;
    });

    const compareAlphabetically = (a, b) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true });
    const primaryCategory = product => getProductCategories(product).slice().sort(compareAlphabetically)[0] || '';
    filtered.sort((a,b) => {
        if (currentSort === "price-asc") return Number(a.price) - Number(b.price);
        if (currentSort === "price-desc") return Number(b.price) - Number(a.price);
        if (currentSort === "name") return a.name.localeCompare(b.name);
        if (currentSort === "stock") return Number(b.stock) - Number(a.stock);
        return compareAlphabetically(primaryCategory(a), primaryCategory(b)) || compareAlphabetically(a.name, b.name);
    });
    return filtered;
  }

    function renderCategoryOptions(select) {
        if (!select) return;
        const selectedValue = select.value || currentCategory;
        const compareAlphabetically = (a, b) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true });
        const collectionProducts = productsData.filter(product => collectionMatchers[currentCollection]?.(product) ?? true);
        const categories = [...new Set(collectionProducts.flatMap(getProductCategories))]
            .sort(compareAlphabetically);
        const options = categories.map(category => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join('');
        select.innerHTML = `<option value="All">All Categories</option>${options}`;
        const hasSelection = Array.from(select.options).some(option => option.value === selectedValue);
        select.value = hasSelection ? selectedValue : 'All';
        currentCategory = select.value;
    }

    function renderSubcategoryOptions(select, category) {
        if (!select) return;
        const compareAlphabetically = (a, b) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true });
        const collectionProducts = productsData.filter(product => collectionMatchers[currentCollection]?.(product) ?? true);
        const subcategories = category === 'All' ? [] : [...new Set(collectionProducts
            .filter(product => getProductCategories(product).includes(category))
            .flatMap(getProductSubcategories))].sort(compareAlphabetically);

        select.innerHTML = `<option value="All">All Subcategories</option>${subcategories.map(subcategory =>
            `<option value="${escapeHtml(subcategory)}">${escapeHtml(subcategory)}</option>`
        ).join('')}`;

        const hasSubcategories = subcategories.length > 0;
        select.hidden = !hasSubcategories;
        select.style.display = hasSubcategories ? '' : 'none';
        select.disabled = !hasSubcategories;
        if (!hasSubcategories || !subcategories.includes(currentSubcategory)) currentSubcategory = 'All';
        select.value = currentSubcategory;
    }

    // Pagination logic
    function getPaginatedProducts() {
        const filtered = getFilteredProducts();
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filtered.slice(start, start + ITEMS_PER_PAGE);
    }

    function getTotalPages() {
        const filtered = getFilteredProducts();
        return Math.ceil(filtered.length / ITEMS_PER_PAGE);
    }

    function syncShopPageUrl() {
        if (!document.getElementById('productsGrid')) return;
        const url = new URL(window.location.href);
        url.searchParams.set('collection', currentCollection);
        if (currentPage > 1) url.searchParams.set('page', String(currentPage));
        else url.searchParams.delete('page');
        window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
    }

    function slugify(text) {
        return String(text).toLowerCase().trim()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-");
    }

    function productPagePath(product) {
        return product.pageUrl || `products/${slugify(product.name)}.html`;
    }

    function productPageHref(product) {
        let path = productPagePath(product);
        const onProductPage = /\/products\/[^/]+$/i.test(window.location.pathname);
        if (onProductPage) path = path.replace(/^products\//i, '');

        const returnTo = document.getElementById('productsGrid')
            ? `${window.location.pathname}${window.location.search}${window.location.hash}`
            : new URLSearchParams(window.location.search).get('return');
        return returnTo ? `${path}${path.includes('?') ? '&' : '?'}return=${encodeURIComponent(returnTo)}` : path;
    }

    function restoreShopReturnLinks() {
        const returnTo = new URLSearchParams(window.location.search).get('return');
        if (!returnTo) return;

        let destination;
        try { destination = new URL(returnTo, window.location.href); }
        catch (error) { return; }
        if (destination.origin !== window.location.origin || !/\/shop\.html$/i.test(destination.pathname)) return;
        const targetHref = `${destination.pathname}${destination.search}${destination.hash}`;

        document.querySelectorAll('a[href]').forEach(link => {
            if (link.classList.contains('mini-cart-link')) return;
            let linkUrl;
            try { linkUrl = new URL(link.getAttribute('href'), window.location.href); }
            catch (error) { return; }
            if (linkUrl.origin === destination.origin && /\/shop\.html$/i.test(linkUrl.pathname)) {
                link.href = targetHref;
            }
        });
    }

    function productImageUrl(src) {
        const value = String(src || '').trim();
        if (!value || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(value)) return value;
        const path = value.replace(/^\/+/, '').replace(/^\.\//, '');
        return /\/products\/[^/]+$/i.test(window.location.pathname) ? `../${path}` : path;
    }

    function absoluteProductImageUrl(src) {
        const value = productImageUrl(src);
        try { return new URL(value, window.location.href).href; }
        catch (error) { return value; }
    }

    function setMetaContent(selector, content) {
        const meta = document.querySelector(selector);
        if (meta) meta.setAttribute('content', content);
    }

    function normalizeRecommendationValue(value) {
        return String(value || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();
    }

    function recommendationSubcategories(product) {
        const explicit = getProductSubcategories(product);
        if (explicit.length) return explicit;

        const categories = getProductCategories(product).map(normalizeRecommendationValue);
        const text = normalizeRecommendationValue([
            product.name, product.description, ...(product.specs || [])
        ].join(' '));
        let label = '';

        if (categories.includes('solar kits')) {
            if (/\b(fan|fans|cooling)\b/.test(text)) label = 'Solar Fans';
            else if (/\b(speaker|speakers|audio|karaoke)\b/.test(text)) label = 'Solar Audio';
            else if (/\b(barber|clipper|hair)\b/.test(text)) label = 'Solar Business Kits';
            else label = 'Solar Home Systems';
        } else if (categories.includes('inverters')) {
            label = /\b(hybrid|on off grid)\b/.test(text) ? 'Hybrid Inverters' : 'Off-grid Inverters';
        } else if (categories.includes('batteries')) {
            if (/\b(gel)\b/.test(text)) label = 'Gel Batteries';
            else if (/\b(lithium|lifepo|lfp)\b/.test(text)) label = 'Lithium Batteries';
        } else if (categories.includes('protective devices') && /\b(voltage|current|meter|protection)\b/.test(text)) {
            label = 'Voltage and Current Protection';
        } else if (categories.includes('solar streetlights') && /\b(all in one|integrated)\b/.test(text)) {
            label = 'All-in-One Solar Streetlights';
        }

        return label ? [label] : [];
    }

    function recommendationSubcategory(product) {
        const values = recommendationSubcategories(product);
        return { keys: values.map(normalizeRecommendationValue), label: values.join(', ') };
    }

    const recommendationStopWords = new Set([
        'the', 'and', 'for', 'with', 'from', 'this', 'that', 'your', 'into', 'its', 'are', 'was', 'has', 'have',
        'solar', 'product', 'products', 'system', 'systems', 'series', 'suitable', 'designed', 'includes', 'including',
        'available', 'elitevolt', 'ghana', 'high', 'quality', 'watt', 'watts', 'unit', 'units'
    ]);

    function recommendationTokens(value) {
        return new Set(normalizeRecommendationValue(value).split(/\s+/).filter(token =>
            token.length > 2 && !recommendationStopWords.has(token) && !/^\d+$/.test(token)
        ));
    }

    function recommendationCategoryBonus(categoryA, categoryB) {
        const complementaryPairs = new Map([
            ['batteries|inverters', 24],
            ['inverters|protective devices', 18],
            ['protective devices|solar kits', 10],
            ['batteries|solar kits', 14],
            ['inverters|solar kits', 14],
            ['solar kits|solar streetlights', 8]
        ]);
        const valuesA = (Array.isArray(categoryA) ? categoryA : [categoryA]).map(normalizeRecommendationValue);
        const valuesB = (Array.isArray(categoryB) ? categoryB : [categoryB]).map(normalizeRecommendationValue);
        let bonus = 0;
        valuesA.forEach(category1 => valuesB.forEach(category2 => {
            bonus = Math.max(bonus, complementaryPairs.get([category1, category2].sort().join('|')) || 0);
        }));
        return bonus;
    }

    function scoreRelatedProduct(current, candidate) {
        let score = 0;
        const currentCategories = getProductCategories(current).map(normalizeRecommendationValue);
        const candidateCategories = getProductCategories(candidate).map(normalizeRecommendationValue);
        const currentSubcategory = recommendationSubcategory(current);
        const candidateSubcategory = recommendationSubcategory(candidate);

        if (currentCategories.some(category => candidateCategories.includes(category))) score += 38;
        score += currentSubcategory.keys.filter(key => candidateSubcategory.keys.includes(key)).length * 72;
        score += recommendationCategoryBonus(currentCategories, candidateCategories);

        const currentNameTokens = recommendationTokens(current.name);
        const currentTokens = recommendationTokens([
            current.name, current.description, ...(current.specs || []), ...getProductCategories(current), ...getProductSubcategories(current)
        ].join(' '));
        const candidateNameTokens = recommendationTokens(candidate.name);
        const candidateTokens = recommendationTokens([
            candidate.name, candidate.description, ...(candidate.specs || []), ...getProductCategories(candidate), ...getProductSubcategories(candidate)
        ].join(' '));

        currentTokens.forEach(token => {
            if (!candidateTokens.has(token)) return;
            score += currentNameTokens.has(token) && candidateNameTokens.has(token) ? 9 :
                currentNameTokens.has(token) ? 5 : 2;
        });
        if (candidate.stock) score += 1;
        return score;
    }

    function updateRelatedProducts() {
        const productInfo = window.EV_PRODUCT;
        const grid = document.querySelector('.related-product-grid');
        if (!productInfo || !grid) return;

        const current = productsData.find(product => product.id === productInfo.id);
        const section = grid.closest('.related-products');
        if (!current) {
            if (section) section.hidden = true;
            return;
        }

        const recommendations = productsData
            .filter(product => product.id !== current.id)
            .map(product => ({ product, score: scoreRelatedProduct(current, product) }))
            .filter(result => result.score > 0)
            .sort((a, b) => b.score - a.score || Number(Boolean(b.product.stock)) - Number(Boolean(a.product.stock)) || a.product.name.localeCompare(b.product.name))
            .slice(0, 3)
            .map(result => result.product);

        if (recommendations.length === 0) {
            if (section) section.hidden = true;
            return;
        }
        if (section) section.hidden = false;

        const title = section?.querySelector('h2');
        if (title) title.textContent = 'Related products';
        section?.querySelector('p')?.remove();

        grid.innerHTML = recommendations.map(product => {
            const group = recommendationSubcategory(product);
            const note = group.label || getProductCategories(product).join(', ') || 'Related match';
            return `<a class="related-product-card" href="${escapeHtml(productPageHref(product))}" aria-label="View ${escapeHtml(product.name)}">
                <img src="${escapeHtml(productImageUrl(product.mainImg))}" alt="${escapeHtml(product.name)}" loading="lazy" decoding="async">
                <span class="related-product-copy">
                    <strong>${escapeHtml(product.name)}</strong>
                    <small>${escapeHtml(note)}</small>
                    <b>${renderPriceMarkup(product)}</b>
                </span>
            </a>`;
        }).join('');
    }

    function paintWishlist() {
        const wishes = getWishlist();
        document.querySelectorAll("[data-wish]").forEach(btn => {
            const active = wishes.includes(btn.dataset.wish);
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", active ? "true" : "false");
            if (btn.classList.contains("product-wishlist")) {
                btn.textContent = active ? "♥ Saved to wishlist" : "♡ Save to wishlist";
            } else {
                btn.textContent = active ? "♥" : "♡";
            }
            btn.setAttribute("aria-label", active ? "Remove from wishlist" : "Add to wishlist");
        });
    }

    function toggleWishlist(id) {
        const items = getWishlist();
        const index = items.indexOf(id);
        if (index >= 0) {
            items.splice(index, 1);
        } else {
            items.push(id);
            const product = productsData.find(item => item.id === id);
            if (product) {
                const unitPrice = Number(product.price) || 0;
                trackMetaEvent("AddToWishlist", {
                    content_ids: [product.id],
                    content_name: product.name,
                    content_type: "product",
                    content_category: getProductCategoryPaths(product).join(" | "),
                    value: unitPrice,
                    currency: "GHS",
                    contents: [{ id: product.id, quantity: 1, item_price: unitPrice }]
                });
            }
        }
        setWishlist(items);
        paintWishlist();
    }

    function renderProducts() {
        const container = document.getElementById('productsGrid');
        if(!container) return;
        const totalPages = getTotalPages();
        currentPage = Math.max(1, Math.min(currentPage, Math.max(1, totalPages)));
        syncShopPageUrl();
        const paginated = getPaginatedProducts();
        
        if(paginated.length === 0) {
            const emptyMsg = currentWishlistOnly
                ? '<div style="grid-column:1/-1; text-align:center; padding:2rem;">♡ Your wishlist is empty. Tap the heart on any product to save it here.</div>'
                : '<div style="grid-column:1/-1; text-align:center; padding:2rem;">🔍 No products found</div>';
            container.innerHTML = emptyMsg;
            const pagination = document.getElementById('paginationControls');
            if (pagination) pagination.innerHTML = '';
            return;
        }
        
        container.innerHTML = paginated.map(p => `
            <div class="product-card">
                ${!p.stock ? '<div class="out-of-stock-badge">OUT OF STOCK</div>' : ''}
                <a href="${escapeHtml(productPageHref(p))}" class="product-image-link"><img class="product-image" src="${escapeHtml(p.mainImg)}" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async"></a>
                <div class="product-title-row">
                    <div class="product-title">${escapeHtml(p.name)}</div>
                    <button class="wishlist-btn" type="button" data-wish="${p.id}" aria-label="Add ${escapeHtml(p.name)} to wishlist" aria-pressed="false">♡</button>
                </div>
                <div class="product-price ${getPricePresentation(p).isDiscounted ? 'is-discounted' : ''}">${renderPriceMarkup(p)}</div>
                <div class="product-card-actions">
                    <a class="btn-details product-page-link" href="${escapeHtml(productPageHref(p))}" aria-label="View details for ${escapeHtml(p.name)}"><i class="fas fa-eye"></i> Details</a>
                    <button class="btn-add" ${!p.stock ? 'disabled' : ''} onclick="addToCart('${p.id}')">${p.stock ? 'Add to cart' : 'Out of stock'}</button>
                </div>
            </div>
        `).join('');
        
        // Render pagination buttons
        renderPagination(totalPages);
        paintWishlist();
    }
    
    function renderPagination(totalPages) {
        const container = document.getElementById('paginationControls');
        if(!container) return;
        if(totalPages <= 1) {
            container.innerHTML = '';
            return;
        }
        let html = `<button class="page-btn" onclick="goToPage(${currentPage-1})" ${currentPage===1 ? 'disabled' : ''}>‹ Prev</button>`;
        for(let i=1; i<=totalPages; i++) {
            if(i===1 || i===totalPages || (i>=currentPage-1 && i<=currentPage+1)) {
                html += `<button class="page-btn ${i===currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
            } else if(i===currentPage-2 || i===currentPage+2) {
                html += `<span style="padding:0 4px;">...</span>`;
            }
        }
        html += `<button class="page-btn" onclick="goToPage(${currentPage+1})" ${currentPage===totalPages ? 'disabled' : ''}>Next ›</button>`;
        container.innerHTML = html;
    }
    
    function goToPage(page) {
        const total = getTotalPages();
        if(page < 1 || page > total) return;
        currentPage = page;
        renderProducts();
        // scroll to top of products
        document.querySelector('.products-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    function updateAllUI() {
        renderProducts();
        updateCartDrawer();
        updateCartBadge();
    }
    
    function updateCartBadge() {
        const totalItems = cart.reduce((sum,i)=> sum + i.quantity, 0);
        document.querySelectorAll('#cartItemCount, [data-cart-count]').forEach(badge => {
            badge.style.display = totalItems > 0 ? 'inline-flex' : 'none';
            badge.textContent = totalItems > 99 ? '99+' : totalItems;
        });
        const floatingCart = document.getElementById('floatingCartBtn');
        if (floatingCart) {
            const hasItems = totalItems > 0;
            floatingCart.hidden = !hasItems;
            if (hasItems) floatingCart.style.removeProperty('display');
            else floatingCart.style.setProperty('display', 'none', 'important');
        }
    }
    
    function updateCartDrawer() {
        const container = document.getElementById('drawerCartContent');
        if(!container) return;
        if(cart.length===0) { container.innerHTML = '<div class="empty-cart-message">🛒 Your cart is empty</div>'; return; }
        let html = '<ul class="cart-items-list">';
        let total=0;
        cart.forEach(item=> {
            const prod = productsData.find(p=>p.id===item.id);
            const avail = prod && prod.stock;
            if(!avail) return;
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            html += `<li class="cart-item-drawer">
                        <div class="cart-item-info">
                            <strong>${escapeHtml(item.name)}</strong><br>
                            <small>GH₵ ${formatPrice(item.price)}</small>
                        </div>
                        <div class="cart-item-controls">
    <button onclick="changeQuantity('${item.id}',-1)">-</button>
    <span>${item.quantity}</span>
    <button onclick="changeQuantity('${item.id}',1)">+</button>

    <button class="remove-item-btn"
        onclick="removeFromCart('${item.id}')">
        ×
    </button>
</div>
                    </li>`;
        });

        html += `</ul><div class="drawer-total">Total: GH₵ ${formatPrice(total)}</div>
                <div class="drawer-buttons">
                    <button class="clear-cart-btn-sm" onclick="clearCart()">🗑 Clear Cart</button>
                    <button class="btn-whatsapp" onclick="checkoutWhatsApp()">💬 WhatsApp Order</button>
                    <button class="btn-email" onclick="checkoutEmail()">✉️ Email Order</button>
                </div>
                <div class="cart-note-drawer"><i class="fas fa-info-circle"></i> Unavailable items auto-removed</div>`;
        container.innerHTML = html;
    }
    
    function buildOrderMsg() {
        const avail = cart.filter(item=> productsData.find(p=>p.id===item.id && p.stock));
        if(avail.length===0) return null;
        let msg = "🛒 *NEW ORDER*\n---------------------------\n";
        let total=0;
        avail.forEach((item,i)=>{ const cost=item.price*item.quantity; total+=cost; msg+=`${i+1}. ${item.name} x${item.quantity} - GH₵ ${formatPrice(cost)}\n`; });
        msg+=`---------------------------\n💰 Total: GH₵ ${formatPrice(total)}\nPlease process my order.`;
        return { text: msg, items: avail, total };
    }
    function checkoutWhatsApp() {
        const order = buildOrderMsg();
        if(!order) { alert("No available items in cart"); return; }
        trackMetaCheckout(order.items, order.total);
        window.open(`https://wa.me/233249976762?text=${encodeURIComponent(order.text)}`,'_blank');
    }
    function checkoutEmail() {
        const order = buildOrderMsg();
        if(!order) { alert("No available items in cart"); return; }
        trackMetaCheckout(order.items, order.total);
        window.location.href = `mailto:info@elitevoltsystems.com?subject=Order&body=${encodeURIComponent(order.text)}`;
    }
    
    function showToast(msg) {
        const t = document.createElement('div');
        t.innerText = msg;
        t.style.position='fixed'; t.style.bottom='90px'; t.style.left='50%'; t.style.transform='translateX(-50%)';
        t.style.background='#0b2b26'; t.style.color='white'; t.style.padding='6px 16px'; t.style.borderRadius='40px';
        t.style.fontSize='0.75rem'; t.style.zIndex='1400';
        document.body.appendChild(t);
        setTimeout(()=>t.remove(),1800);
    }
    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[char]);
    }
    
    // Install one shared cart drawer on every page. Product and content pages
    // use the same cart state as the shop without navigating away from the page.
    function ensureCartUI() {
        if (!document.getElementById('evCartRuntimeStyles')) {
            const style = document.createElement('style');
            style.id = 'evCartRuntimeStyles';
            style.textContent = `
                .mini-cart-link { position:relative; display:inline-flex; align-items:center; gap:.4rem; }
                .mini-cart-link .cart-badge { position:absolute; top:-7px; right:-12px; min-width:18px; height:18px; padding:0 4px; border-radius:999px; align-items:center; justify-content:center; background:#dc2626; color:#fff; font:800 .65rem/1 Arial,sans-serif; }
                .ev-cart-overlay { display:block; position:fixed; inset:0; z-index:2400; background:rgba(15,23,42,.52); opacity:0; visibility:hidden; transition:opacity .2s ease,visibility .2s ease; }
                .ev-cart-overlay.active { opacity:1; visibility:visible; }
                .ev-cart-panel { position:fixed; z-index:2401; top:0; right:0; bottom:0; width:min(92vw,430px); max-width:100vw; display:flex !important; flex-direction:column; background:#fff; color:#17211d; box-shadow:-16px 0 48px rgba(15,23,42,.2); transform:translateX(105%); visibility:hidden; transition:transform .24s ease,visibility .24s ease; }
                .ev-cart-panel.open { transform:translateX(0); visibility:visible; }
                .ev-cart-panel .drawer-header { display:flex; align-items:center; justify-content:space-between; gap:1rem; padding:1rem 1.1rem; border-bottom:1px solid #e2e8f0; }
                .ev-cart-panel .drawer-header h3 { margin:0; color:#0b3d34; }
                .ev-cart-panel .close-drawer { min-width:44px; min-height:44px; border:0; border-radius:50%; background:#edf2ef; color:#17211d; font-size:1.6rem; cursor:pointer; }
                .ev-cart-panel .drawer-content { flex:1; overflow:auto; padding:1rem; -webkit-overflow-scrolling:touch; }
                .ev-cart-panel .cart-items-list { list-style:none; padding:0; margin:0; }
                .ev-cart-panel .cart-item-drawer { display:flex; align-items:center; justify-content:space-between; gap:.75rem; padding:.9rem 0; border-bottom:1px solid #e2e8f0; }
                .ev-cart-panel .cart-item-info { min-width:0; overflow-wrap:anywhere; }
                .ev-cart-panel .cart-item-controls { display:flex; align-items:center; gap:.4rem; flex:none; }
                .ev-cart-panel .cart-item-controls button { min-width:36px; min-height:36px; border:1px solid #dbe4dd; border-radius:9px; background:#f8faf9; color:#17211d; font:700 1rem/1 Arial,sans-serif; cursor:pointer; }
                .ev-cart-panel .cart-item-controls .remove-item-btn { background:#dc2626; color:#fff; border:0; }
                .ev-cart-panel .drawer-total { padding:1rem 0; font-weight:800; font-size:1.1rem; }
                .ev-cart-panel .drawer-buttons { display:grid; gap:.6rem; }
                .ev-cart-panel .drawer-buttons button { min-height:46px; border:0; border-radius:10px; padding:.7rem .9rem; color:#fff; font:inherit; font-size:.95rem; font-weight:700; cursor:pointer; }
                .ev-cart-panel .clear-cart-btn-sm { background:#dc2626; }
                .ev-cart-panel .btn-whatsapp { background:#16833d; }
                .ev-cart-panel .btn-email { background:#0b3d34; }
                .ev-cart-panel .cart-note-drawer { margin-top:.8rem; color:#64748b; font-size:.8rem; }
                .ev-cart-fab { position:fixed; z-index:1800; right:16px; bottom:calc(16px + env(safe-area-inset-bottom)); width:auto; min-width:112px; height:56px; display:none; align-items:center; justify-content:center; gap:.55rem; padding:0 18px; border:0; border-radius:999px; background:#0b3d34; color:#fff; box-shadow:0 8px 24px rgba(15,23,42,.22); font-size:1rem; font-weight:800; cursor:pointer; }
                .ev-cart-fab .cart-badge { position:absolute; top:-4px; right:-3px; min-width:20px; height:20px; padding:0 4px; border-radius:999px; align-items:center; justify-content:center; background:#dc2626; color:#fff; font:800 .68rem/1 Arial,sans-serif; }
                .ev-cart-fab.near-footer { opacity:0; pointer-events:none; transform:translateY(12px); }
                .related-product-copy .price-before { display:block; color:#64748b; font-size:.78em; text-decoration:line-through; }
                .related-product-copy .discount-badge,.related-product-copy .promotion-label { display:inline-block; margin-left:.35rem; }
                @media(max-width:899px) { .ev-cart-fab { display:inline-flex; } }
                @media(prefers-reduced-motion:reduce) { .ev-cart-overlay,.ev-cart-panel { transition:none; } }
            `;
            document.head.appendChild(style);
        }

        if (!document.getElementById('drawerOverlay')) {
            document.body.insertAdjacentHTML('beforeend', '<div class="drawer-overlay ev-cart-overlay" id="drawerOverlay" aria-hidden="true"></div>');
        } else {
            document.getElementById('drawerOverlay').classList.add('ev-cart-overlay');
        }
        if (!document.getElementById('cartDrawer')) {
            document.body.insertAdjacentHTML('beforeend', '<aside class="cart-drawer ev-cart-panel" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartDrawerTitle" aria-hidden="true" tabindex="-1"><div class="drawer-header"><h3 id="cartDrawerTitle">Your Cart</h3><button class="close-drawer" id="closeDrawerBtn" type="button" aria-label="Close cart">×</button></div><div class="drawer-content" id="drawerCartContent"><div class="empty-cart-message">Your cart is empty</div></div></aside>');
        } else {
            const drawer = document.getElementById('cartDrawer');
            drawer.classList.add('ev-cart-panel');
            drawer.style.removeProperty('display');
        }
        if (!document.getElementById('floatingCartBtn')) {
            document.body.insertAdjacentHTML('beforeend', '<button class="floating-cart ev-cart-fab" id="floatingCartBtn" type="button" aria-label="Open cart" aria-haspopup="dialog" aria-expanded="false" hidden style="display:none!important"><i class="fas fa-shopping-cart" aria-hidden="true"></i><span class="floating-cart-label">Cart</span><span class="cart-badge" data-cart-count style="display:none">0</span></button>');
        } else {
            document.getElementById('floatingCartBtn').classList.add('ev-cart-fab');
        }

        document.querySelectorAll('.main-nav, .nav-links').forEach(nav => {
            const existingCartLink = nav.querySelector('.mini-cart-link');
            if (existingCartLink) {
                existingCartLink.setAttribute('aria-label', 'Open cart');
                if (!existingCartLink.querySelector('.mini-cart-label')) {
                    const label = document.createElement('span');
                    label.className = 'mini-cart-label';
                    label.textContent = 'Cart';
                    existingCartLink.insertBefore(label, existingCartLink.querySelector('.cart-badge'));
                }
                return;
            }
            const link = document.createElement('a');
            link.href = /\/(?:blog|products)\//i.test(window.location.pathname) ? '../shop.html' : 'shop.html';
            link.className = 'mini-cart-link';
            link.setAttribute('aria-label', 'Open cart');
            link.innerHTML = '<i class="fas fa-shopping-cart" aria-hidden="true"></i><span class="mini-cart-label">Cart</span><span class="cart-badge" data-cart-count style="display:none">0</span>';
            nav.appendChild(link);
        });
        document.querySelectorAll('.mini-cart-link').forEach(link => {
            link.setAttribute('aria-haspopup', 'dialog');
            if (!link.hasAttribute('aria-expanded')) link.setAttribute('aria-expanded', 'false');
        });
    }

    // Drawer controls
    let lastCartTrigger = null;
    let previousBodyOverflow = '';
    function openDrawer(trigger) {
        const drawer = document.getElementById('cartDrawer');
        const overlay = document.getElementById('drawerOverlay');
        if (!drawer || !overlay) return;
        lastCartTrigger = trigger || document.activeElement;
        previousBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        drawer.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
        overlay.classList.add('active');
        document.querySelectorAll('.mini-cart-link, #floatingCartBtn').forEach(button => button.setAttribute('aria-expanded', 'true'));
        document.getElementById('closeDrawerBtn')?.focus();
    }
    function closeDrawer() {
        const drawer = document.getElementById('cartDrawer');
        const overlay = document.getElementById('drawerOverlay');
        if (!drawer || !overlay) return;
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        overlay.classList.remove('active');
        document.body.style.overflow = previousBodyOverflow;
        document.querySelectorAll('.mini-cart-link, #floatingCartBtn').forEach(button => button.setAttribute('aria-expanded', 'false'));
        if (lastCartTrigger && document.contains(lastCartTrigger)) lastCartTrigger.focus();
        lastCartTrigger = null;
    }
    
    // Event listeners
    ensureCartUI();
    document.getElementById('floatingCartBtn')?.addEventListener('click', event => openDrawer(event.currentTarget));
    document.getElementById('closeDrawerBtn')?.addEventListener('click', closeDrawer);
    document.getElementById('drawerOverlay')?.addEventListener('click', closeDrawer);
    document.querySelectorAll('.mini-cart-link').forEach(link => link.addEventListener('click', event => {
        event.preventDefault();
        openDrawer(link);
    }));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('cartDrawer')?.classList.contains('open')) closeDrawer(); });
    const floatingCart = document.getElementById('floatingCartBtn');
    const siteFooter = document.querySelector('.site-footer');
    if (floatingCart && siteFooter && 'IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            const footerVisible = entries.some(entry => entry.isIntersecting);
            floatingCart.classList.toggle('near-footer', footerVisible);
            floatingCart.setAttribute('aria-hidden', String(footerVisible));
        }, { rootMargin: '0px 0px -24px 0px' }).observe(siteFooter);
    }
    
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const clearBtn = document.getElementById('clearSearchBtn');
    if (searchInput && currentSearchTerm) searchInput.value = currentSearchTerm;
    const syncClearSearchButton = () => {
        if (searchInput && clearBtn) clearBtn.hidden = !searchInput.value;
    };
    syncClearSearchButton();
    const runSearch = () => {
        currentSearchTerm = (searchInput?.value || '').trim();
        currentPage = 1;
        const hasEmail = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(currentSearchTerm);
        const phoneLikeValues = currentSearchTerm.match(/\+?\d[\d\s().-]{7,}\d/g) || [];
        const hasPhone = phoneLikeValues.some(value => value.replace(/\D/g, '').length >= 8);
        if (currentSearchTerm && !hasEmail && !hasPhone) {
            const parameters = {
                search_string: currentSearchTerm.slice(0, 100),
                content_type: "product"
            };
            if (currentCategory !== "All") parameters.content_category = currentCategory;
            trackMetaEvent("Search", parameters);
        }
        renderProducts();
    };
    searchInput?.addEventListener('input', (e) => { currentSearchTerm = e.target.value; currentPage = 1; syncClearSearchButton(); renderProducts(); });
    searchInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); runSearch(); } });
    searchBtn?.addEventListener('click', runSearch);
    clearBtn?.addEventListener('click', () => {
        if (!searchInput) return;
        searchInput.value = '';
        currentSearchTerm = '';
        currentPage = 1;
        syncClearSearchButton();
        renderProducts();
        searchInput.focus();
    });

    const categoryFilter = document.getElementById("categoryFilter");
    const subcategoryFilter = document.getElementById("subcategoryFilter");
    const sortFilter = document.getElementById("sortProducts");
    const stockFilter = document.getElementById("stockFilter");
    const maxPriceFilter = document.getElementById("maxPriceFilter");

    const wishlistToggleBtn = document.getElementById("wishlistToggleBtn");

    renderCollectionTiles();
    document.getElementById("shopCollections")?.addEventListener("click", function(event) {
        const button = event.target.closest("[data-collection]");
        if (!button) return;
        currentCollection = button.dataset.collection;
        currentCategory = "All";
        currentSubcategory = "All";
        currentWishlistOnly = false;
        if (wishlistToggleBtn) {
            wishlistToggleBtn.classList.remove("active");
            wishlistToggleBtn.setAttribute("aria-pressed", "false");
            wishlistToggleBtn.innerHTML = '<i class="far fa-heart"></i> Wishlist';
        }
        renderCategoryOptions(categoryFilter);
        renderSubcategoryOptions(subcategoryFilter, currentCategory);
        renderCollectionTiles();
        currentPage = 1;
        renderProducts();
    });
    renderCategoryOptions(categoryFilter);
    renderSubcategoryOptions(subcategoryFilter, currentCategory);
    categoryFilter?.addEventListener("change", function() {
        currentCategory = this.value;
        currentSubcategory = 'All';
        renderSubcategoryOptions(subcategoryFilter, currentCategory);
        currentPage = 1;
        renderProducts();
    });
    subcategoryFilter?.addEventListener("change", function() { currentSubcategory = this.value; currentPage = 1; renderProducts(); });
    sortFilter?.addEventListener("change", function() { currentSort = this.value; currentPage = 1; renderProducts(); });
    stockFilter?.addEventListener("change", function() { currentStock = this.value; currentPage = 1; renderProducts(); });
    maxPriceFilter?.addEventListener("input", function() { currentMaxPrice = this.value; currentPage = 1; renderProducts(); });
    wishlistToggleBtn?.addEventListener("click", function() {
        currentWishlistOnly = !currentWishlistOnly;
        this.classList.toggle("active", currentWishlistOnly);
        this.setAttribute("aria-pressed", currentWishlistOnly ? "true" : "false");
        this.innerHTML = currentWishlistOnly ? '<i class="fas fa-heart"></i> Showing wishlist' : '<i class="far fa-heart"></i> Wishlist';
        currentPage = 1;
        renderProducts();
    });
    document.addEventListener("click", function(e) {
        const wishlistButton = e.target.closest("[data-wish]");
        if (wishlistButton) {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(wishlistButton.dataset.wish);
            return;
        }
        const addButton = e.target.closest("[data-product-add]");
        if (addButton) {
            e.preventDefault();
            addToCart(addButton.dataset.productAdd);
        }
    });
    
    window.addToCart = addToCart; window.changeQuantity = changeQuantity; window.clearCart = clearCart;
    window.removeFromCart = removeFromCart;
    window.checkoutWhatsApp = checkoutWhatsApp; window.checkoutEmail = checkoutEmail;
    window.goToPage = goToPage;
    window.toggleWishlist = toggleWishlist;
    
    renderProductPagePrice();
    restoreShopReturnLinks();
    loadCart();
    paintWishlist();
