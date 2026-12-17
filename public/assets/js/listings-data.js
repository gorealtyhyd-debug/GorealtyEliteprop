/* Project lists for the Villas and Apartments pages.
   Apartments = the GoRealty elite list (29 projects) from Atlas (atlasgorealty.tech, Favourites > Elite).
   Builder, locality, unit mix, sizes, RERA number and completion date are from each project's TS-RERA
   filing as shown in Atlas (read 28 Nov 2026). Sizes are the range of the main BHK types; a few obviously
   mistyped filings (e.g. a 65-lakh sq ft flat) were left out of the range. "Completion" is the RERA
   building-completion date, so a past date means the project was due to be complete by then.
   Villas = two communities from gorealtyprophub.com, as asked by the client for now.
   Each row: [name, configuration, size in sft, completion, RERA (1/0), own photo or '', builder · locality, RERA no.]. */
window.GR_LISTINGS = {
  villas: [
    ['Sage by Raghava Villas', '4 BHK Triplex Villas', '5,647 – 6,370', 'Aug 2029', 1, '', 'Raghava', ''],
    ['The Promenade Villas', '4 BHK Luxury Villas', '3,996 – 4,086', 'June 2027', 1, '', '', '']
  ],
  apartments: [
    ['Prestige Clairemont', '3 & 4 BHK Apartments', '1,988 – 4,060', 'Nov 2027', 1, 'assets/img/pc-1c.jpg', 'Prestige Group · Kokapet', 'P02400005677'],
    ['CINQ by Raghava', '4 BHK Ultra-Luxury Apartments', '3,575 – 3,644', 'Feb 2031', 1, 'assets/img/cq-2.jpg', 'Raghava · Financial District', 'P02400009341'],
    ['The Art', '2 & 3 BHK Apartments, Villaments', '1,173 – 1,862', 'Ready to move', 1, 'assets/img/art-1.jpg', 'Giridhari Homes · Bandlaguda Jagir', 'P02400000378'],
    ['Skyven', '4 BHK Sky Homes', '3,535 – 6,278', 'Feb 2030', 1, '', 'Elegantea Infra · Kokapet', 'P02400009501'],
    ['The Pearl', '4 BHK Sky Mansions', '5,300 – 5,400', 'Aug 2028', 1, '', 'Auro Realty · Khanammet', 'P02400005068'],
    ['DSR Valar', '4 BHK Apartments', '3,242 – 4,080', 'Aug 2027', 1, '', 'DSR Prime Spaces · Kokapet', 'P02400005583'],
    ['Fortune Sonthalia Sky Villas', '4 BHK Sky Villas', '4,887 – 7,890', 'Sep 2026', 1, '', 'Sri Sreenivasa Infra · Kokapet', 'P02400002503'],
    ['SAS Crown', '4 & 5 BHK Apartments', '6,305 – 17,622', 'Mar 2027', 1, '', 'SRIAS Developers · Kokapet', 'P02400002786'],
    ['The Marquise', '3, 4, 5 & 6 BHK Apartments', '3,475 – 15,089', 'Jun 2028', 1, '', 'Sri Sreenivasa Infra · Kokapet', 'P02400006708'],
    ['Eka One by Raichandanis', '4 & 5 BHK Apartments', '3,536 – 15,825', 'Aug 2028', 1, '', 'Raichandani Constructions · Kokapet', 'P02400005161'],
    ['DSR Skymarq', '3, 4 & 5 BHK Apartments', '3,999 – 15,998', 'Dec 2027', 1, '', 'DSR SSI Builders and Developers · Puppalaguda', 'P02400005887'],
    ['Candeur Skyline', '4 BHK Apartments', '6,520 – 11,999', 'Feb 2029', 1, '', 'Candeur Constructions', 'P02400005946'],
    ['Western Marina', '4 BHK Apartments', '5,475 – 13,195', 'Dec 2027', 1, '', 'Western Constructions Windsor Park', 'P02400005389'],
    ['YOO Hyderabad by Myscape', '4 BHK Apartments', '8,006 – 8,325', 'Dec 2027', 1, '', 'Myscape Properties · Puppalaguda', 'P02400004289'],
    ['One Oak', '3 & 4 BHK Apartments', '4,240 – 7,800', 'Dec 2027', 1, '', 'Deepaditya Developers · Manchirevula', 'P02400004291'],
    ['Capital', '5 BHK Apartments', '5,499 – 10,999', 'Sep 2027', 1, '', 'Sri Madhura Kamakshi Constructions', 'P02400004427'],
    ['Elan by Meenakshi', '4 BHK Apartments', '3,353 – 9,300', 'Feb 2026', 1, '', 'Meenakshi Infrastructures', 'P02400005947'],
    ['Vamsiram Newmark', '4 BHK Apartments', 'From 3,885', 'Nov 2028', 1, '', 'Vamsiram Newmark Urban · Narsingi', 'P02400007343'],
    ['Nishada', '3 & 4 BHK Apartments', '3,174 – 4,617', 'Dec 2026', 1, '', 'Aqua Space Developers', 'P02400004696'],
    ['Alekhya Rise', '2, 3 & 4 BHK Apartments', '3,014 – 6,415', 'Jan 2027', 1, '', 'Alekhya Homes', 'P02400004409'],
    ['W by DSR', '4 BHK Apartments', '5,999', 'Sep 2026', 1, '', 'DSR Builders and Developers · Kondapur', 'P02400002277'],
    ['Marvel Advaya', '4 BHK Apartments', '4,370', 'May 2026', 1, '', 'Marvel Infra', 'P02500008225'],
    ['Myscape Otomo', '4 BHK Apartments', '4,725 – 5,550', 'Dec 2025', 1, '', 'Myscape Properties', 'P02400004083'],
    ['Sai Raghavendra’s B R Icon', '3 & 4 BHK Apartments', '1,477 – 5,440', 'Nov 2025', 1, '', 'Sai Raghavendra Constructions and Developers', 'P02500002074'],
    ['Fortune One', '3 & 4 BHK Apartments', '2,395 – 3,960', 'May 2025', 1, '', 'Sri Sreenivasa Constructions', 'P02500001139'],
    ['Aparna One', '3 & 4 BHK Apartments', '1,743 – 5,216', 'Jul 2024', 1, '', 'Aparna Infrahousing', 'P02500000269'],
    ['Myscape Loft', '4 BHK Apartments', '5,100 – 5,200', 'Mar 2023', 1, '', 'Myscape Properties · Puppalaguda', 'P02400001747'],
    ['Myscape Isle of Sky', '4 BHK Apartments', '7,718', 'Jun 2021', 1, '', 'Myscape Properties', 'P02400000466'],
    ['Vamsiram’s Jyothi Cosmos', '', '', 'On request', 1, '', 'Kondapur', '']
  ],
  /* representative stock photos (Pexels licence), used in rotation for projects without a photo of their own */
  stock: {
    villas: ['10647324', '28054849'],
    apartments: ['38197605', '11576307', '40651442', '31656167', '5186362', '30506378', '33528643', '39135603', '11631278', '29560596', '37125479', '39485845', '40415323']
  }
};
/* every project has its own page, named after it: cards and search open it (pages are made by build-all.js) */
window.GR_LISTINGS.pages = {};
['apartments', 'villas'].forEach(t => window.GR_LISTINGS[t].forEach(r => { window.GR_LISTINGS.pages[r[0]] = r[0].toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.html'; }));
