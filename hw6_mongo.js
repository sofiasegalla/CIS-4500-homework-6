// Question 1
var answer_1 = db.laureates.countDocuments({$or: [{bornCity: "Philadelphia, PA" }, {'prizes.affiliations': {$elemMatch: {name: "University of Pennsylvania"}}}]});

// Question 2
var answer_2 = db.laureates.aggregate([ 
    {$unwind: "$prizes"}, 
    {$match: {"prizes.category": "chemistry"}},
    {$group: {id: {year: "$prizes.year", category: "$prizes.category"}, laureates: {$push: {firstname: "$firstname", surname: "$surname"}}}},])

// Question 3
var answer_3 = db.laureates.find({bornCountry: "Germany", diedCountry: {$ne: "Germany"}}, {_id: 0, firstname: 1, surname: 1, bornCountry: 1, diedCountry: 1})

// Question 4
var answer_4 = db.laureates.find({$or: [{'prizes.affiliations': {$elemMatch: {country: "France"}}}, {'prizes.affiliations': {$elemMatch: {country: "Germany"}}}], 'prizes.year': { $lt: "1950" }}, 
{_id: 0, firstname: 1, surname: 1, 'prizes.affiliations': 1} )

// Question 5
var answer_5 =  db.prizes.aggregate([
    {$project: {_id: 0, category: 1, year: 1, count: { $size: "$laureates" }}},
    {$sort: {category: 1, year: 1}}])
  
// Question 6
var answer_6 = db.laureates.aggregate([
    {$group: {_id: "$bornCountry", count: { $sum: 1 }}},
    {$sort: {count: -1}},
    {$limit: 1},
    {$project: {_id: 1,count: 1}}])
  

// DO NOT FORGET TO ANSWER Q13 IN README.txt