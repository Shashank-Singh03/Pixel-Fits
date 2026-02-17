'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sparkles, Upload, ChevronRight } from 'lucide-react'
import type { SkinTone, Height, BodyType, Gender } from '@/types'
import { analyzeStyle, analyzeStyleImage } from '@/lib/api'

const SKIN_TONES: SkinTone[] = ['Fair', 'Wheatish', 'Brown', 'Dark']
const HEIGHTS: Height[] = ['Short', 'Medium', 'Tall']
const BODY_TYPES: BodyType[] = ['Slim', 'Average', 'Heavyset']
const GENDERS: Gender[] = ['Men', 'Women', 'Kids']
const CITIES = ['Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Pune', 'Chennai', 'Kolkata', 'Jaipur', 'Lucknow', 'Goa']

export default function StylePage() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [gender, setGender] = useState<Gender | ''>('')
    const [skinTone, setSkinTone] = useState<SkinTone | ''>('')
    const [height, setHeight] = useState<Height | ''>('')
    const [bodyType, setBodyType] = useState<BodyType | ''>('')
    const [city, setCity] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [imagePreview, setImagePreview] = useState<string | null>(null)

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        // Show preview
        const reader = new FileReader()
        reader.onload = (ev) => setImagePreview(ev.target?.result as string)
        reader.readAsDataURL(file)

        try {
            setIsLoading(true)
            setError('')
            const result = await analyzeStyleImage(file)
            setSkinTone(result.skinTone as SkinTone)
            setBodyType(result.bodyType as BodyType)
            setHeight(result.height as Height)
            setStep(2) // Jump to review
        } catch {
            setError('Image analysis failed. Please fill in manually.')
        } finally {
            setIsLoading(false)
        }
    }

    const handleSubmit = async () => {
        if (!gender || !skinTone || !height || !bodyType || !city) {
            setError('Please fill all fields')
            return
        }

        try {
            setIsLoading(true)
            setError('')
            const profile = await analyzeStyle({
                skinTone,
                bodyType,
                height,
                gender,
                city,
            })
            // Store profile ID for product feed
            sessionStorage.setItem('profileId', profile.profileId)
            sessionStorage.setItem('styleProfile', JSON.stringify(profile))
            router.push('/feed')
        } catch {
            setError('Failed to save profile. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 pt-24 pb-12">
            <div className="max-w-2xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-full mb-4">
                        <Sparkles className="h-5 w-5" />
                        <span className="font-semibold">Style Analysis</span>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        {step === 1 ? 'Tell Us About You' : 'Review & Submit'}
                    </h1>
                    <p className="text-gray-600">
                        {step === 1
                            ? 'Answer a few questions or upload a photo'
                            : 'Confirm your details and get personalized recommendations'}
                    </p>
                </div>

                {/* Progress */}
                <div className="flex items-center justify-center space-x-2 mb-8">
                    <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-indigo-600' : 'bg-gray-300'}`} />
                    <div className={`w-12 h-0.5 ${step >= 2 ? 'bg-indigo-600' : 'bg-gray-300'}`} />
                    <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-indigo-600' : 'bg-gray-300'}`} />
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {/* Step 1: Image Upload + Basic Info */}
                {step === 1 && (
                    <div className="space-y-6">
                        {/* Image Upload */}
                        <div className="bg-white rounded-xl shadow-sm border p-6">
                            <h3 className="font-semibold text-gray-900 mb-3">Quick: Upload a Photo (Optional)</h3>
                            <label className="block border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-indigo-400 transition-colors">
                                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-lg mx-auto" />
                                ) : (
                                    <>
                                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                                        <p className="text-gray-600">Drop photo or click to upload</p>
                                        <p className="text-sm text-gray-400 mt-1">We&apos;ll detect your attributes automatically</p>
                                    </>
                                )}
                            </label>
                        </div>

                        {/* Manual Selection */}
                        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-5">
                            <h3 className="font-semibold text-gray-900">Or Tell Us Manually</h3>

                            {/* Gender */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">I&apos;m shopping for</label>
                                <div className="flex gap-3">
                                    {GENDERS.map((g) => (
                                        <button
                                            key={g}
                                            onClick={() => setGender(g)}
                                            className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-all ${gender === g
                                                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                                                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                                                }`}
                                        >
                                            {g}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Skin Tone */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Skin Tone</label>
                                <div className="flex gap-3 flex-wrap">
                                    {SKIN_TONES.map((t) => (
                                        <button
                                            key={t}
                                            onClick={() => setSkinTone(t)}
                                            className={`py-2 px-4 rounded-lg border-2 font-medium transition-all ${skinTone === t
                                                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                                                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                                                }`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Height */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
                                <div className="flex gap-3">
                                    {HEIGHTS.map((h) => (
                                        <button
                                            key={h}
                                            onClick={() => setHeight(h)}
                                            className={`flex-1 py-2 px-4 rounded-lg border-2 font-medium transition-all ${height === h
                                                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                                                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                                                }`}
                                        >
                                            {h}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Body Type */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Body Type</label>
                                <div className="flex gap-3">
                                    {BODY_TYPES.map((b) => (
                                        <button
                                            key={b}
                                            onClick={() => setBodyType(b)}
                                            className={`flex-1 py-2 px-4 rounded-lg border-2 font-medium transition-all ${bodyType === b
                                                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                                                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                                                }`}
                                        >
                                            {b}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* City */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Your City</label>
                                <select
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    className="w-full py-3 px-4 rounded-lg border-2 border-gray-200 text-gray-700 focus:border-indigo-600 focus:outline-none"
                                >
                                    <option value="">Select your city</option>
                                    {CITIES.map((c) => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <button
                            onClick={() => setStep(2)}
                            disabled={!gender || !skinTone || !height || !bodyType || !city}
                            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                        >
                            Continue <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                )}

                {/* Step 2: Review & Submit */}
                {step === 2 && (
                    <div className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm border p-6">
                            <h3 className="font-semibold text-gray-900 mb-4">Your Style Profile</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { label: 'Shopping For', value: gender },
                                    { label: 'Skin Tone', value: skinTone },
                                    { label: 'Height', value: height },
                                    { label: 'Body Type', value: bodyType },
                                    { label: 'City', value: city },
                                ].map((field) => (
                                    <div key={field.label} className="bg-gray-50 rounded-lg p-3">
                                        <span className="text-sm text-gray-500">{field.label}</span>
                                        <p className="font-semibold text-gray-900">{field.value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setStep(1)}
                                className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                            >
                                Back
                            </button>
                            <button
                                onClick={handleSubmit}
                                disabled={isLoading}
                                className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        See My Recommendations <Sparkles className="h-5 w-5" />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
