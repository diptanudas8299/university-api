import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Simple JSON API
app.get("/api/universities", (req, res) => {
  res.json([
    { id: 1, name: "Alpha Private University", city: "Noida", state: "UP" },
    { id: 2, name: "Beta International University", city: "Bengaluru", state: "Karnataka" }
  ]);
});

// Nested JSON API
app.get("/api/universities/:id/details", (req, res) => {
  const { id } = req.params;

  const data = {
    1: {
      id: 1,
      name: "Alpha Private University",
      overview: "A reputed private university focusing on engineering & management.",
      courses: [
        { name: "B.Tech CSE", duration: "4 years" },
        { name: "MBA", duration: "2 years" }
      ],
      fees: {
        min: 150000,
        max: 350000,
        currency: "INR",
        breakdown: [
          { course: "B.Tech CSE", yearlyFee: 180000 },
          { course: "MBA", yearlyFee: 250000 }
        ]
      },
      placements: {
        highestPackage: "35 LPA",
        averagePackage: "7.5 LPA",
        topRecruiters: ["TCS", "Infosys", "Amazon"]
      },
      facilities: ["Hostel", "WiFi Campus", "Library", "Labs"]
    },
    2: {
      id: 2,
      name: "Beta International University",
      overview: "Known for global curriculum and strong industry tie-ups.",
      courses: [
        { name: "BBA", duration: "3 years" },
        { name: "BCA", duration: "3 years" }
      ],
      fees: {
        min: 120000,
        max: 280000,
        currency: "INR",
        breakdown: [
          { course: "BBA", yearlyFee: 140000 },
          { course: "BCA", yearlyFee: 130000 }
        ]
      },
      placements: {
        highestPackage: "22 LPA",
        averagePackage: "6 LPA",
        topRecruiters: ["Deloitte", "Accenture", "Cognizant"]
      },
      facilities: ["Hostel", "Cafeteria", "Sports Complex", "Library"]
    }
  };

  const uni = data[id];
  if (!uni) return res.status(404).json({ error: "University not found" });
  res.json(uni);
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
