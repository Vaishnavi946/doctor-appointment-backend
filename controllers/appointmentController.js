import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date } = req.body;

    const appointment = await prisma.appointment.create({
      data: {
        userId: req.user.id,
        doctorId,
        date: new Date(date),
      },
    });

    res.json({ message: "Appointment booked", appointment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getUserAppointments = async (req, res) => {
  try {
    const appointments = await prisma.appointment.findMany({
      where: { userId: req.user.id },
      include: { doctor: true },
    });

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
