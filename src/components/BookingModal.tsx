'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'react-hot-toast'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Modal, ModalActions } from '@/components/ui/modal'
import { bookingSchema, type BookingFormData } from '@/lib/validations'
import { formatCurrency } from '@/lib/format'
import { 
  Calendar, 
  Clock, 
  MapPin, 
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Package,
  AlertCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: BookingFormData) => void
}

const services = [
  { id: '1', name: 'Deep Clean', basePrice: 50000, memberPrice: 45000, time: '2-3 hari', description: 'Pembersihan menyeluruh sepatu Anda' },
  { id: '2', name: 'Repaint', basePrice: 75000, memberPrice: 70000, time: '3-4 hari', description: 'Restorasi warna sepatu' },
  { id: '3', name: 'Whitening Canvas', basePrice: 45000, memberPrice: 40000, time: '2-4 hari', description: 'Perawatan khusus canvas putih' },
  { id: '4', name: 'Premium Care', basePrice: 100000, memberPrice: 90000, time: '4-5 hari', description: 'Paket lengkap deep clean + repaint' },
]

const shoeTypes = [
  { value: 'sneakers', label: 'Sneakers' },
  { value: 'running', label: 'Running Shoes' },
  { value: 'basketball', label: 'Basketball Shoes' },
  { value: 'casual', label: 'Casual Shoes' },
  { value: 'formal', label: 'Formal Shoes' },
  { value: 'boots', label: 'Boots' },
]

const shoeConditions = [
  { value: 'good', label: 'Baik - Pemakaian Normal' },
  { value: 'fair', label: 'Sedang - Ada Noda Ringan' },
  { value: 'poor', label: 'Buruk - Kotor Berat' },
  { value: 'damaged', label: 'Rusak - Perlu Perbaikan' },
]

const timeSlots = [
  '09:00 - 11:00',
  '11:00 - 13:00',
  '13:00 - 15:00',
  '15:00 - 17:00',
  '17:00 - 19:00',
  '19:00 - 21:00',
]

export function BookingModal({ isOpen, onClose, onSubmit }: BookingModalProps) {
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  })

  const watchedService = watch('serviceId')
  const watchedShoeCount = watch('shoeCount', 1)

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId)
    setValue('serviceId', serviceId)
  }

  const handleNext = () => {
    if (step === 1 && !selectedService) {
      toast.error('Pilih layanan terlebih dahulu')
      return
    }
    if (step === 2) {
      const pickupDate = watch('pickupDate')
      const pickupTime = watch('pickupTime')
      if (!pickupDate || !pickupTime) {
        toast.error('Lengkapi tanggal dan waktu pengambilan')
        return
      }
    }
    setStep(step + 1)
  }

  const handleBack = () => {
    setStep(step - 1)
  }

  const onFormSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true)
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    toast.success('Booking berhasil! Kami akan menghubungi Anda segera.')
    onSubmit(data)
    setIsSubmitting(false)
    onClose()
    setStep(1)
    setSelectedService(null)
  }

  const selectedServiceData = services.find(s => s.id === selectedService)
  const totalPrice = selectedServiceData ? selectedServiceData.basePrice * watchedShoeCount : 0

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" title="Booking Layanan">
      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition",
                  s <= step ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
                )}>
                  {s}
                </div>
                {s < 3 && (
                  <div className={cn(
                    "flex-1 h-1 mx-2 transition",
                    s < step ? "bg-blue-600" : "bg-gray-200"
                  )} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-600">
            <span>Pilih Layanan</span>
            <span>Jadwal & Lokasi</span>
            <span>Detail Sepatu</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-2 gap-4 mb-6">
                {services.map((service) => (
                  <motion.div
                    key={service.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card
                      className={cn(
                        "cursor-pointer transition-all hover:shadow-lg hover:border-blue-500",
                        selectedService === service.id ? "border-blue-500 shadow-lg ring-2 ring-blue-500 ring-opacity-20" : "border-gray-200"
                      )}
                      onClick={() => handleServiceSelect(service.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Package className="w-5 h-5 text-blue-600" />
                            <h3 className="font-semibold text-sm">{service.name}</h3>
                          </div>
                          {selectedService === service.id && (
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mb-3">{service.description}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-blue-600">{formatCurrency(service.basePrice)}</p>
                            <p className="text-xs text-gray-500">Member: {formatCurrency(service.memberPrice)}</p>
                          </div>
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                            <Clock className="w-3 h-3 inline mr-1" />
                            {service.time}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Tanggal Pengambilan
                </label>
                <Input
                  type="date"
                  {...register('pickupDate')}
                  className={errors.pickupDate ? 'border-red-300' : ''}
                />
                {errors.pickupDate && (
                  <p className="mt-1 text-xs text-red-600 flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {errors.pickupDate.message}
                  </p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Jam Pengambilan
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <motion.button
                      key={slot}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setValue('pickupTime', slot)}
                      className={cn(
                        "px-3 py-2 text-sm border rounded-lg transition hover:border-blue-500",
                        watch('pickupTime') === slot ? "border-blue-500 bg-blue-50" : "border-gray-200"
                      )}
                    >
                      {slot}
                    </motion.button>
                  ))}
                </div>
                {errors.pickupTime && (
                  <p className="mt-1 text-xs text-red-600 flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {errors.pickupTime.message}
                  </p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Alamat Penjemputan
                </label>
                <Textarea
                  {...register('pickupAddress')}
                  placeholder="Masukkan alamat lengkap penjemputan..."
                  className={errors.pickupAddress ? 'border-red-300' : ''}
                  rows={3}
                />
                {errors.pickupAddress && (
                  <p className="mt-1 text-xs text-red-600 flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {errors.pickupAddress.message}
                  </p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Alamat Pengantaran
                </label>
                <Textarea
                  {...register('deliveryAddress')}
                  placeholder="Masukkan alamat lengkap pengantaran..."
                  className={errors.deliveryAddress ? 'border-red-300' : ''}
                  rows={3}
                />
                {errors.deliveryAddress && (
                  <p className="mt-1 text-xs text-red-600 flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {errors.deliveryAddress.message}
                  </p>
                )}
              </motion.div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Package className="w-4 h-4 inline mr-1" />
                  Jumlah Sepatu
                </label>
                <Input
                  type="number"
                  min="1"
                  max="10"
                  {...register('shoeCount', { valueAsNumber: true })}
                  className={errors.shoeCount ? 'border-red-300' : ''}
                />
                {errors.shoeCount && (
                  <p className="mt-1 text-xs text-red-600 flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {errors.shoeCount.message}
                  </p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Select
                  label="Jenis Sepatu"
                  options={shoeTypes}
                  {...register('shoeType')}
                  error={errors.shoeType?.message}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Select
                  label="Kondisi Sepatu"
                  options={shoeConditions}
                  {...register('shoeCondition')}
                  error={errors.shoeCondition?.message}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">Merk Sepatu (Opsional)</label>
                <Input {...register('shoeBrand')} placeholder="Contoh: Nike, Adidas, dll" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">Model Sepatu (Opsional)</label>
                <Input {...register('shoeModel')} placeholder="Contoh: Air Jordan 1, Yeezy, dll" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">Catatan Tambahan</label>
                <Textarea {...register('notes')} placeholder="Catatan khusus untuk sepatu Anda..." rows={3} />
              </motion.div>

              {selectedServiceData && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <Card className="bg-blue-50 border-blue-200">
                    <CardHeader>
                      <CardTitle className="text-lg">Ringkasan Pesanan</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Layanan</span>
                        <span className="font-medium">{selectedServiceData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Jumlah Sepatu</span>
                        <span className="font-medium">{watchedShoeCount} pasang</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Estimasi Waktu</span>
                        <span className="font-medium">{selectedServiceData.time}</span>
                      </div>
                      <div className="border-t border-blue-200 pt-3 flex justify-between">
                        <span className="font-semibold">Total Biaya</span>
                        <span className="font-bold text-lg text-blue-600">
                          Rp {totalPrice.toLocaleString()}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <ModalActions>
          <Button
            type="button"
            variant="outline"
            onClick={step === 1 ? onClose : handleBack}
            disabled={isSubmitting}
          >
            {step === 1 ? 'Batal' : <ChevronLeft className="w-4 h-4" />}
            {step > 1 && <span className="ml-1">Kembali</span>}
          </Button>
          {step < 3 ? (
            <Button type="button" onClick={handleNext}>
              Lanjut
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Memproses...' : 'Konfirmasi Booking'}
              <CheckCircle className="w-4 h-4 ml-1" />
            </Button>
          )}
        </ModalActions>
      </form>
    </Modal>
  )
}
