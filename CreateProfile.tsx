import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload } from "lucide-react";

const CreateProfile = () => {
  return (
    <Layout showSidebar={false}>
      <Card className="p-8 shadow-md max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 text-center text-foreground">
          Create Your <span className="text-primary">Profile</span>
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Fill in your details to get noticed by top employers
        </p>
        
        <form className="space-y-8">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-foreground border-b pb-2">
              Personal Information
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input id="firstName" type="text" className="bg-white" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input id="lastName" type="text" className="bg-white" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" type="email" className="bg-white" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" type="tel" className="bg-white" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input id="dob" type="date" className="bg-white" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select>
                  <SelectTrigger id="gender" className="bg-white">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50">
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea id="address" className="bg-white min-h-[80px]" />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Select>
                  <SelectTrigger id="city" className="bg-white">
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50">
                    <SelectItem value="ahmedabad">Ahmedabad</SelectItem>
                    <SelectItem value="amreli">Amreli</SelectItem>
                    <SelectItem value="anand">Anand</SelectItem>
                    <SelectItem value="bharuch">Bharuch</SelectItem>
                    <SelectItem value="bhavnagar">Bhavnagar</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input id="state" type="text" className="bg-white" placeholder="Gujarat" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pincode">Pin Code</Label>
                <Input id="pincode" type="text" className="bg-white" />
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-foreground border-b pb-2">
              Education
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="highestQualification">Highest Qualification *</Label>
                <Select>
                  <SelectTrigger id="highestQualification" className="bg-white">
                    <SelectValue placeholder="Select qualification" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50">
                    <SelectItem value="high-school">High School</SelectItem>
                    <SelectItem value="diploma">Diploma</SelectItem>
                    <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                    <SelectItem value="masters">Master's Degree</SelectItem>
                    <SelectItem value="phd">Ph.D.</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization/Field</Label>
                <Input id="specialization" type="text" className="bg-white" placeholder="e.g., Computer Science" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="university">University/College Name</Label>
                <Input id="university" type="text" className="bg-white" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="graduationYear">Year of Graduation</Label>
                <Input id="graduationYear" type="text" className="bg-white" placeholder="e.g., 2022" />
              </div>
            </div>
          </div>

          {/* Professional Details */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-foreground border-b pb-2">
              Professional Details
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience *</Label>
                <Select>
                  <SelectTrigger id="experience" className="bg-white">
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50">
                    <SelectItem value="fresher">Fresher</SelectItem>
                    <SelectItem value="0-1">0-1 years</SelectItem>
                    <SelectItem value="1-3">1-3 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5-10">5-10 years</SelectItem>
                    <SelectItem value="10+">10+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="currentCompany">Current/Last Company</Label>
                <Input id="currentCompany" type="text" className="bg-white" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="designation">Current/Last Designation</Label>
                <Input id="designation" type="text" className="bg-white" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="industry">Industry *</Label>
                <Select>
                  <SelectTrigger id="industry" className="bg-white">
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50">
                    <SelectItem value="accounting">Accounting</SelectItem>
                    <SelectItem value="administrative">Administrative</SelectItem>
                    <SelectItem value="advertising">Advertising</SelectItem>
                    <SelectItem value="agriculture">Agriculture</SelectItem>
                    <SelectItem value="architecture">Architecture</SelectItem>
                    <SelectItem value="it">Information Technology</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">Skills (Comma separated) *</Label>
              <Input 
                id="skills" 
                type="text" 
                className="bg-white" 
                placeholder="e.g., JavaScript, React, Node.js, Communication" 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="about">About Yourself</Label>
              <Textarea 
                id="about" 
                className="bg-white min-h-[120px]" 
                placeholder="Tell us about your career objectives, strengths, and what makes you a great candidate..."
              />
            </div>
          </div>

          {/* Job Preferences */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-foreground border-b pb-2">
              Job Preferences
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="jobType">Preferred Job Type</Label>
                <Select>
                  <SelectTrigger id="jobType" className="bg-white">
                    <SelectValue placeholder="Select job type" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50">
                    <SelectItem value="full-time">Full Time</SelectItem>
                    <SelectItem value="part-time">Part Time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="freelance">Freelance</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="expectedSalary">Expected Salary (Annual)</Label>
                <Input id="expectedSalary" type="text" className="bg-white" placeholder="e.g., 500000" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferredLocation">Preferred Location</Label>
                <Input id="preferredLocation" type="text" className="bg-white" placeholder="e.g., Ahmedabad, Mumbai" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="availability">Available to Join</Label>
                <Select>
                  <SelectTrigger id="availability" className="bg-white">
                    <SelectValue placeholder="Select availability" />
                  </SelectTrigger>
                  <SelectContent className="bg-white z-50">
                    <SelectItem value="immediate">Immediately</SelectItem>
                    <SelectItem value="15-days">Within 15 days</SelectItem>
                    <SelectItem value="1-month">Within 1 month</SelectItem>
                    <SelectItem value="2-months">Within 2 months</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Resume Upload */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-foreground border-b pb-2">
              Resume
            </h3>
            
            <div className="space-y-2">
              <Label htmlFor="resume">Upload Resume *</Label>
              <div className="flex items-center gap-4">
                <Input 
                  id="resume" 
                  type="file" 
                  className="bg-white flex-1" 
                  accept=".pdf,.doc,.docx"
                />
                <Button type="button" variant="outline" size="icon">
                  <Upload className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Accepted formats: PDF, DOC, DOCX (Max 5MB)
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6">
            <Button type="submit" className="flex-1" size="lg">
              Create Profile
            </Button>
            <Button type="reset" variant="outline" className="flex-1" size="lg">
              Clear Form
            </Button>
          </div>
        </form>
      </Card>
    </Layout>
  );
};

export default CreateProfile;
