import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await prisma.doctor.findMany();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addDoctor = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Only admin can add doctors" });
    }

    const { name, specialization, experience } = req.body;

    const doctor = await prisma.doctor.create({
      data: { name, specialization, experience },
    });

    res.json({ message: "Doctor added", doctor });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
