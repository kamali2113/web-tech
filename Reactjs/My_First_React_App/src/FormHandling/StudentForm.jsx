import React from 'react';

const StudentForm = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg overflow-hidden">
        
        {/* Header */}
        <div className="bg-blue-600 py-4 px-6">
          <h1 className="text-2xl font-bold text-white text-center">Job Application Form</h1>
        </div>

        <form className="p-8 space-y-6">
          {/* Name Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="firstname" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input type="text" name='firstname' id='firstname' className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="John" />
            </div>
            <div>
              <label htmlFor="lastname" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input type="text" name='lastname' id='lastname' className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Doe" />
            </div>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input type="email" name='email' id='email' className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="email@example.com" />
            </div>
            <div>
              <label htmlFor="phonenumber" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input type="tel" name='phonenumber' id='phonenumber' className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="+1 (555) 000-0000" />
            </div>
          </div>

          {/* Passwords */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" name='password' id='password' className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none transition" />
            </div>
            <div>
              <label htmlFor="confirmpassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <input type="password" name='confirmpassword' id='confirmpassword' className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none transition" />
            </div>
          </div>

          {/* Gender & DOB */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              <div className="flex space-x-4 mt-2">
                <label className="flex items-center space-x-2"><input type="radio" name='gender' value="male" className="text-blue-600" /> <span>Male</span></label>
                <label className="flex items-center space-x-2"><input type="radio" name='gender' value="female" className="text-blue-600" /> <span>Female</span></label>
                <label className="flex items-center space-x-2"><input type="radio" name='gender' value="other" className="text-blue-600" /> <span>Other</span></label>
              </div>
            </div>
            <div>
              <label htmlFor="dob" className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <input type="date" name='dob' id='dob' className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none transition" />
            </div>
          </div>

          {/* Skills */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-gray-50 p-3 rounded-md">
              {['HTML', 'CSS', 'JS', 'REACT', 'JAVA', 'SQL'].map(skill => (
                <label key={skill} className="flex items-center space-x-2">
                  <input type="checkbox" name='skill' value={skill} className="rounded text-blue-600 focus:ring-blue-500" />
                  <span className="text-sm text-gray-600">{skill}</span>
                </label>
              ))}
            </div>
          </div>

          {/* City Selection */}
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <select name="city" id="city" className="w-full border border-gray-300 rounded-md p-2 bg-white focus:ring-2 focus:ring-blue-500 outline-none transition">
              <option value="">--Select your city--</option>
              <option value="Chennai">Chennai</option>
              <option value="Kerala">Kerala</option>
              <option value="Kochi">Kochi</option>
              <option value="Goa">Goa</option>
              <option value="Iceland">Iceland</option>
            </select>
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <textarea id="address" name="address" rows="3" className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Enter your full address..."></textarea>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md shadow transition duration-200">
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;