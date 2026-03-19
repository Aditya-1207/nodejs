const { count } = require("console");
const {MongoClient, ObjectId} = require("mongodb");

const url = "mongodb+srv://kulkarniaditya12_db_user:yw53obMepHB73ip2@cluster0.uhqpkxm.mongodb.net/";
const client = new MongoClient(url);

//Define the DB name
const dbName = "DB1";
//Connect DB with async main function
async function main() {
    await client.connect();
    console.log("DB Connected successfully");
    //Collection
    const db = client.db(dbName);
    const collection = db.collection("User");
  
    const  data = {
        firstName:"Vibha",
        lastName:"Kulkarni",
        city:"Phaltan"
    }
    const dataArray  = [
        {
            "firstName" :"Deepika",
            "lastName" : "Padukone",
            "city" : "Mumbai"
        },
        {
            "firstName" :"Ranveer",
            "lastName" : "Singh",
            "city" : "Mumbai"
        }
    ];

    //Insert one : Input argument is always only one doc
    const insertOne = await collection.insertOne(data);
     console.log("Document inserted from code successfully",insertOne);
    //Insert many: Input argument is always an array
    const docFromCode = await collection.insertMany(dataArray);
    console.log("Documents inserted from code successfully",docFromCode);

    //Find one doc
    const findOne = await collection.find({"firstName":"Aditya"}).toArray();
    console.log("The document found is ",findOne);

    //Find and update a doc
    const findAndUpdate = await collection.updateMany({"firstName":"Deepika"},{$set: {"firstName":"Ranveer"},$set: {"lastName":"Singh"}});
    console.log("Updated the document ",findAndUpdate);

    //FInd and delete
    const findAndDelete = await collection.findOneAndDelete({firstName:"Deepika"});
    console.log("Deleted document successfully",findAndDelete)

    const deleteIt = await collection.deleteOne({"_id":new ObjectId('69bae5454a00001e5e9570d2')});
    console.log("THe object is deleted: ",deleteIt)

    //List all the documents in a collection
    const documents = await collection.find({}).toArray();
    console.log("The collection contains documents as: ",documents);

    //Count of documents
    const result = await collection.countDocuments({});
    console.log("The count is ",result);
       
    return "Done."
}

//Call main function and close DB at last
main().then(console.log).catch(console.error).finally(()=>{
    client.close();
})