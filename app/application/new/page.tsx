"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Camera, User, Users, CreditCard, X, RefreshCw, Trash2, Plus } from "lucide-react";

export default function NewApplicationPage() {
  const [attendees, setAttendees] = useState([{ id: 1, webFileNumber: "", fullName: "" }]);
  const [formData, setFormData] = useState({
    passportPhoto: "",
    ivacLocation: "",
    visaType: "",
    webFileNumber: "",
    fullName: "",
    email: "",
    otpPhone: "",
    ivacPassword: "",
    gmailAppPassword: "",
    purposeOfVisit: "",
    otpCode: "",
    paymentInitiator: "",
    paymentType: "",
    paymentMobileNumber: "",
    paymentPin: "",
  });

  const addAttendee = () => {
    setAttendees([...attendees, { id: Date.now(), webFileNumber: "", fullName: "" }]);
  };

  const removeAttendee = (id: number) => {
    setAttendees(attendees.filter((a) => a.id !== id));
  };

  const updateAttendee = (id: number, field: string, value: string) => {
    setAttendees(
      attendees.map((a) => (a.id === id ? { ...a, [field]: value } : a))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log("Form submitted", { formData, attendees });
  };

  const handleClear = () => {
    setFormData({
      passportPhoto: "",
      ivacLocation: "",
      visaType: "",
      webFileNumber: "",
      fullName: "",
      email: "",
      otpPhone: "",
      ivacPassword: "",
      gmailAppPassword: "",
      purposeOfVisit: "",
      otpCode: "",
      paymentInitiator: "",
      paymentType: "",
      paymentMobileNumber: "",
      paymentPin: "",
    });
    setAttendees([{ id: 1, webFileNumber: "", fullName: "" }]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-5xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              New Indian Visa Application
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">
              Fill out the visa application form with accurate information
            </p>
          </div>
          <Button 
            variant="outline" 
            onClick={handleClear}
            className="border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear Form
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Passport Photo */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-blue-500/10 dark:bg-blue-500/20">
                  <Camera className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                Passport Photo *
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-12 text-center hover:border-indigo-400 dark:hover:border-indigo-600 transition-colors cursor-pointer bg-slate-50 dark:bg-slate-900/50">
                <Camera className="h-16 w-16 mx-auto mb-4 text-slate-400 dark:text-slate-600" />
                <p className="font-semibold mb-2 text-slate-900 dark:text-slate-100">Click to upload</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  JPG, PNG, WEBP • Max 100KB
                </p>
              </div>
            </CardContent>
          </Card>

          {/* IVAC & Visa Type */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Select IVAC & Visa Type</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ivacLocation" className="text-slate-700 dark:text-slate-300 font-medium">
                  IVAC Location *
                </Label>
                <Select
                  id="ivacLocation"
                  value={formData.ivacLocation}
                  onChange={(e) => setFormData({ ...formData, ivacLocation: e.target.value })}
                  className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                  required
                >
                  <option value="">Select IVAC Location</option>
                  <option value="dhaka">Dhaka</option>
                  <option value="chittagong">Chittagong</option>
                  <option value="sylhet">Sylhet</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="visaType" className="text-slate-700 dark:text-slate-300 font-medium">
                  Visa Type *
                </Label>
                <Select
                  id="visaType"
                  value={formData.visaType}
                  onChange={(e) => setFormData({ ...formData, visaType: e.target.value })}
                  className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                  required
                >
                  <option value="">Select Visa Type</option>
                  <option value="tourist">Tourist</option>
                  <option value="business">Business</option>
                  <option value="medical">Medical</option>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Main Applicant */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20">
                  <User className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                Main Applicant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="webFileNumber" className="text-slate-700 dark:text-slate-300 font-medium">
                    Web File Number
                  </Label>
                  <Input
                    id="webFileNumber"
                    value={formData.webFileNumber}
                    onChange={(e) => setFormData({ ...formData, webFileNumber: e.target.value })}
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-slate-700 dark:text-slate-300 font-medium">
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700 dark:text-slate-300 font-medium">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="otpPhone" className="text-slate-700 dark:text-slate-300 font-medium">
                    OTP Phone *
                  </Label>
                  <Input
                    id="otpPhone"
                    value={formData.otpPhone}
                    onChange={(e) => setFormData({ ...formData, otpPhone: e.target.value })}
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                    required
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  OTP will be auto-fetched when you enter email and password
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ivacPassword" className="text-slate-700 dark:text-slate-300 font-medium">
                    IVAC Registered Password *
                  </Label>
                  <Input
                    id="ivacPassword"
                    type="password"
                    value={formData.ivacPassword}
                    onChange={(e) => setFormData({ ...formData, ivacPassword: e.target.value })}
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gmailAppPassword" className="text-slate-700 dark:text-slate-300 font-medium">
                    Gmail App Password
                  </Label>
                  <Input
                    id="gmailAppPassword"
                    type="password"
                    value={formData.gmailAppPassword}
                    onChange={(e) => setFormData({ ...formData, gmailAppPassword: e.target.value })}
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="purposeOfVisit" className="text-slate-700 dark:text-slate-300 font-medium">
                  Purpose of Visit (Minimum 15, Maximum 52 Characters) *
                </Label>
                <Textarea
                  id="purposeOfVisit"
                  value={formData.purposeOfVisit}
                  onChange={(e) => setFormData({ ...formData, purposeOfVisit: e.target.value })}
                  rows={3}
                  minLength={15}
                  maxLength={52}
                  className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                  required
                />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {formData.purposeOfVisit.length}/52 characters
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="otpCode" className="text-slate-700 dark:text-slate-300 font-medium">
                  OTP Code
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="otpCode"
                    value={formData.otpCode}
                    onChange={(e) => setFormData({ ...formData, otpCode: e.target.value })}
                    placeholder="OTP will be auto-fetched"
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                  />
                  <Button type="button" variant="outline" size="icon" className="border-slate-200 dark:border-slate-700">
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  OTP will be auto-fetched from email (optional - form can be submitted without OTP)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Attendees */}
          <Card className="border-0 shadow-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-purple-500/10 dark:bg-purple-500/20">
                  <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                Attendees
              </CardTitle>
              <Button 
                type="button" 
                variant="outline" 
                onClick={addAttendee}
                className="border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Attendee
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {attendees.map((attendee, index) => (
                <div key={attendee.id} className="p-5 border border-slate-200 dark:border-slate-700 rounded-lg space-y-4 bg-slate-50/50 dark:bg-slate-900/30">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">Attendee {index + 1}</h4>
                    {attendees.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeAttendee(attendee.id)}
                        className="hover:bg-red-50 dark:hover:bg-red-950/20"
                      >
                        <X className="h-4 w-4 text-red-600 dark:text-red-400" />
                      </Button>
                    )}
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-slate-700 dark:text-slate-300 font-medium">Web File Number</Label>
                      <Input
                        value={attendee.webFileNumber}
                        onChange={(e) =>
                          updateAttendee(attendee.id, "webFileNumber", e.target.value)
                        }
                        className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-slate-700 dark:text-slate-300 font-medium">Full Name</Label>
                      <Input
                        value={attendee.fullName}
                        onChange={(e) =>
                          updateAttendee(attendee.id, "fullName", e.target.value)
                        }
                        className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Payment Information */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20">
                  <CreditCard className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                Payment Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="paymentInitiator" className="text-slate-700 dark:text-slate-300 font-medium">
                    Payment Initiator *
                  </Label>
                  <Select
                    id="paymentInitiator"
                    value={formData.paymentInitiator}
                    onChange={(e) => setFormData({ ...formData, paymentInitiator: e.target.value })}
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                    required
                  >
                    <option value="">Select payment initiator</option>
                    <option value="self">Self Pay</option>
                    <option value="other">Other</option>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentType" className="text-slate-700 dark:text-slate-300 font-medium">
                    Payment Type
                  </Label>
                  <Select
                    id="paymentType"
                    value={formData.paymentType}
                    onChange={(e) => setFormData({ ...formData, paymentType: e.target.value })}
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                  >
                    <option value="">Select Payment Type</option>
                    <option value="pathaopay">PathaoPay</option>
                    <option value="bkash">bKash</option>
                    <option value="nagad">Nagad</option>
                  </Select>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="paymentMobileNumber" className="text-slate-700 dark:text-slate-300 font-medium">
                    Payment Mobile Number
                  </Label>
                  <Input
                    id="paymentMobileNumber"
                    value={formData.paymentMobileNumber}
                    onChange={(e) => setFormData({ ...formData, paymentMobileNumber: e.target.value })}
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentPin" className="text-slate-700 dark:text-slate-300 font-medium">
                    Payment PIN
                  </Label>
                  <Input
                    id="paymentPin"
                    type="password"
                    value={formData.paymentPin}
                    onChange={(e) => setFormData({ ...formData, paymentPin: e.target.value })}
                    className="border-slate-200 dark:border-slate-700 focus:border-indigo-500 dark:focus:border-indigo-400"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex gap-4 justify-end pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleClear}
              className="border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              size="lg"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all"
            >
              Submit Application
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
