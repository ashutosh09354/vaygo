import {Bike,CarTaxiFront,Car} from 'lucide-react'
export const BRAND='VAYGO'
export const RIDES=[
{id:'bike',name:'Bike Taxi',icon:Bike,baseFare:19,perKm:8,etaMin:3,speedKmh:28,text:'Beat traffic with quick, solo two-wheeler rides.',img:'https://asset.autocarindia.com/static/models/colors/20260416_075433_5f5b1375.png?w=728&q=75&fm=auto'},
{id:'auto',name:'Auto',icon:CarTaxiFront,fare:35,baseFare:30,perKm:14,etaMin:4,speedKmh:22,text:'Breezy, metered-style rides for everyday errands.',img:'https://static.vecteezy.com/system/resources/thumbnails/066/114/941/small/cng-auto-car-silhouette-line-art-illustration-of-eco-friendly-rickshaw-free-png.png',imgClass:'object-contain p-3'},
{id:'cab',name:'Cab',icon:Car,baseFare:65,perKm:19,etaMin:6,speedKmh:24,text:'AC sedans and hatchbacks for comfortable trips.',img:'https://static.vecteezy.com/system/resources/previews/021/839/176/non_2x/yellow-taxi-car-service-transport-png.png',imgClass:'object-contain p-3'}]
export const POPULAR_PLACES=[
'Indiranagar Metro Station',
'Koramangala 4th Block',
'MG Road Trinity Circle',
'Whitefield ITPL Gate',
'Electronic City Phase 1',
'Kempegowda International Airport',
'KSR Bengaluru City Railway Station',
'Yeshwanthpur Junction',
'HSR Layout Sector 2',
'Jayanagar 4th Block',
'Marathahalli Bridge',
'Bellandur Ecospace',
'Hebbal Flyover',
'Brigade Road',
'UB City, Vittal Mallya Road',
'Silk Board Junction']
export const DRIVERS={
bike:[
{name:'Karthik R.',rating:'4.9',trips:'1,420',vehicle:'Honda Activa 6G',plate:'KA 03 MG 4821'},
{name:'Suresh Babu',rating:'4.8',trips:'980',vehicle:'TVS Jupiter',plate:'KA 01 EN 7310'}],
auto:[
{name:'Manjunath K.',rating:'4.9',trips:'2,150',vehicle:'Bajaj RE Compact',plate:'KA 05 AD 2914'},
{name:'Ramesh V.',rating:'4.7',trips:'1,640',vehicle:'Piaggio Ape',plate:'KA 02 AC 6048'}],
cab:[
{name:'Prakash Shetty',rating:'4.9',trips:'1,890',vehicle:'Maruti Suzuki Dzire',plate:'KA 04 AA 9152'},
{name:'Imran Khan',rating:'4.8',trips:'1,310',vehicle:'Hyundai Aura',plate:'KA 53 MB 3479'}]}
export const LINKS=[['Home','home'],['Services','services'],['About Us','about'],['Drive With Us','drive'],['Contact','contact']]
export const REVIEWS=[
['Ananya S.','Bengaluru','The bike taxi gets me past the evening jam and to the metro on time.'],
['Rahul M.','Hyderabad','I see the fare before booking, so there is no haggling at the gate.'],
['Farah K.','Pune','Booking a cab for my parents took under a minute.']]
