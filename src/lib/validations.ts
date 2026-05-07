import * as z from "zod"

export const bookingSchema = z.object({
  serviceId: z.string().min(1, "Pilih layanan"),
  shoeCount: z.number().min(1, "Minimal 1 sepatu").max(10, "Maksimal 10 sepatu"),
  pickupDate: z.string().min(1, "Pilih tanggal pengambilan"),
  pickupTime: z.string().min(1, "Pilih jam pengambilan"),
  pickupAddress: z.string().min(10, "Alamat minimal 10 karakter"),
  deliveryAddress: z.string().min(10, "Alamat minimal 10 karakter"),
  notes: z.string().optional(),
  shoeType: z.string().min(1, "Pilih jenis sepatu"),
  shoeCondition: z.string().min(1, "Pilih kondisi sepatu"),
  shoeBrand: z.string().optional(),
  shoeModel: z.string().optional(),
})

export const customerSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  phone: z.string().min(10, "Nomor telepon minimal 10 digit"),
  email: z.string().email("Email tidak valid").optional().or(z.literal("")),
  address: z.string().min(10, "Alamat minimal 10 karakter"),
})

export const serviceSchema = z.object({
  name: z.string().min(3, "Nama layanan minimal 3 karakter"),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  basePrice: z.number().min(0, "Harga tidak boleh negatif"),
  memberPrice: z.number().min(0, "Harga member tidak boleh negatif").optional(),
  estimatedHours: z.number().min(1, "Estimasi waktu minimal 1 jam"),
  isActive: z.boolean().default(true),
})

export type BookingFormData = z.infer<typeof bookingSchema>
export type CustomerFormData = z.infer<typeof customerSchema>
export type ServiceFormData = z.infer<typeof serviceSchema>
