import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app = express()

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/eventDB")
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });


const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
    venue: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: false
  }
  

});

const Event = mongoose.model("Event", eventSchema);

app.post("/api/events", async (req, res) => {
  try {
    const { name, date, venue, type } = req.body;
    const event = new Event({ name, date, venue, type });
    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ 
        message: "Error creating event", 
        error: error.message });
  }
});


app.get("/api/events", async (req, res) => {
  try {
    const events = await Event.find();  
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ 
        message: "Error fetching events", 
        error: error.message });
  }
});


app.put("/api/events/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const{name , date , venue , type } = req.body;
    const event = await Event.findByIdAndUpdate(
      id,
      { name, date, venue, type },
      { new: true }
    );
    res.status(200).json(event);
  } catch (error) {
    res.status(400).json({ 
        message: "Error updating event", 
        error: error.message });
  }

});

app.delete("/api/events/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findByIdAndDelete(id);
    res.status(200).json(event);
  } catch (error) {
    res.status(400).json({ 
        message: "Error deleting event", 
        error: error.message });
  }
});
 

const PORT=5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});