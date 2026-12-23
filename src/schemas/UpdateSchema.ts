import { z } from "zod";

export const updateSchema = z.object({
    date: z.string().min(1, { message: "Please enter a valid date" }),
    category: z.string().min(1, { message: "Category is required" }),
    amount: z.string().min(1, { message: "Plesea enter a valid Amount" }),
    description: z.string().min(1, { message: "Description is required" }),
     infoOf: z.string().min(1, 'Please select one Option: F'),
});

export type UdpatedExpData = z.infer<typeof updateSchema>