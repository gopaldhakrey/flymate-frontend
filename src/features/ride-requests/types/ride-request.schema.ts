import { z } from "zod";

export const createRideRequestSchema = z.object({
  airportId: z.string().uuid("Please select an airport"),

  destination: z.object({
    name: z.string().min(1),
    address: z.string().min(1),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    confidence: z.number(),
  }, {
    message: "Please select a suggested destination",
  }),

  desiredDepartureTime: z
    .string()
    .min(1, "Departure date and time is required")
    .refine(
      (value) => new Date(value).getTime() > Date.now(),
      "Departure time must be in the future"
    ),

  seatsNeeded: z
    .number()
    .int()
    .min(1, "At least one seat is required")
    .max(8, "Maximum 8 seats are allowed"),
});

export type CreateRideRequestFormData = z.infer<
  typeof createRideRequestSchema
>;
