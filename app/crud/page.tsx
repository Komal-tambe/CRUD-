"use client";

import { useState } from "react";

export default function CrudPage() {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Signal Gift Stores",
      phone: "7025551838",
      address: "8489 Strong St.",
      city: "Las Vegas",
      country: "USA",
    },
  ]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  const [editId, setEditId] = useState<number | null>(null);

  const handleSubmit = () => {
    if (!name || !phone || !address || !city || !country) {
      alert("Fill all fields");
      return;
    }

    if (editId) {
      setCustomers(
        customers.map((customer) =>
          customer.id === editId
            ? {
                ...customer,
                name,
                phone,
                address,
                city,
                country,
              }
            : customer
        )
      );

      setEditId(null);
    } else {
      const newCustomer = {
        id: Date.now(),
        name,
        phone,
        address,
        city,
        country,
      };

      setCustomers([...customers, newCustomer]);
    }

    clearForm();
  };

  const clearForm = () => {
    setName("");
    setPhone("");
    setAddress("");
    setCity("");
    setCountry("");
  };

  const handleDelete = (id: number) => {
    setCustomers(customers.filter((customer) => customer.id !== id));
  };

  const handleEdit = (customer: any) => {
    setEditId(customer.id);
    setName(customer.name);
    setPhone(customer.phone);
    setAddress(customer.address);
    setCity(customer.city);
    setCountry(customer.country);
  };

  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold text-center">
        CRUD Operations
      </h1>

      <div className="mb-6 grid gap-3 md:grid-cols-5">
        <input
          className="border p-2 rounded"
          placeholder="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
      </div>

      <button
        onClick={handleSubmit}
        className="mb-6 bg-blue-600 text-white px-6 py-2 rounded"
      >
        {editId ? "Update Customer" : "Create Customer"}
      </button>

      <table className="w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Customer Name</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Address</th>
            <th className="border p-2">City</th>
            <th className="border p-2">Country</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td className="border p-2">{customer.name}</td>
              <td className="border p-2">{customer.phone}</td>
              <td className="border p-2">{customer.address}</td>
              <td className="border p-2">{customer.city}</td>
              <td className="border p-2">{customer.country}</td>

              <td className="border p-2 space-x-2">
                <button
                  onClick={() => handleEdit(customer)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  UPDATE
                </button>

                <button
                  onClick={() => handleDelete(customer.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  DELETE
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
