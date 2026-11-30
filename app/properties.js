export const types = {
  Warehouse: 'Industrial', Factory: 'Industrial', Godown: 'Industrial',
  'Industrial shed': 'Industrial', Office: 'Commercial', Shop: 'Commercial',
  Flat: 'Residential', 'PG accommodation': 'Residential'
};
export const properties = [
  ['logistics-warehouse','Logistics Warehouse','Warehouse','Bhagwanpur',75000,8500,'warehouse','A large, open-plan warehouse for inventory storage and regional distribution.',['Loading bay','Truck access','Wide-span floor']],
  ['factory-unit','Industrial Factory Unit','Factory','Bhagwanpur',95000,12000,'factory','A standalone industrial unit with space for machinery, staging and vehicle movement.',['Three-phase power','Parking','Loading access']],
  ['storage-godown','Roadside Storage Godown','Godown','Puhana',28000,3200,'godown','A practical storage unit with street-level access and an open layout for racks or bulk stock.',['Shutter access','Ground floor','Vehicle access']],
  ['industrial-shed','High-Clearance Industrial Shed','Industrial shed','Puhana',48000,5600,'warehouse','A flexible shed with room for equipment, bulk storage and on-site operations.',['High roof','Open floor plan','Vehicle access']],
  ['furnished-office','Furnished Office Suite','Office','Roorkee',22000,900,'office','A workspace for a small team with a reception area and a separate meeting room.',['Furnished','Meeting room','Natural light']],
  ['market-shop','High-Street Retail Shop','Shop','Roorkee',17000,450,'shop','A ground-floor retail space with a street-facing entrance and room for displays.',['Street frontage','Ground floor','Display space']],
  ['two-bed-flat','Sunlit 2 BHK Apartment','Flat','Roorkee',14000,1050,'flat','A two-bedroom apartment with a bright living room and space for a dining area.',['2 bedrooms','Balcony','Modular kitchen']],
  ['student-pg','Furnished PG Room','PG accommodation','Roorkee',6500,200,'pg','A furnished room with a study corner and shared facilities. Sample rent is per room.',['Furnished','Study desk','Shared facilities']]
].map(([id,title,type,area,rent,size,image,description,amenities])=>({id,title,type,area,rent,size,image,description,amenities}));

