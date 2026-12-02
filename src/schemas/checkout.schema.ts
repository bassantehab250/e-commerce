
import * as zod from "zod"
export const checkoutSchema = zod
  .object({
    details: zod.string().nonempty("details is required"),
    phone: zod.string().regex(/^01[0125][0-9]{8}$/,"invalid phone number").nonempty("number is required"),
      city:zod.string().nonempty("city is required"),
        paymentMethod: zod.enum(["cash", "card"]),
    })

 export type checkoutSchemaType = zod.infer<typeof checkoutSchema>