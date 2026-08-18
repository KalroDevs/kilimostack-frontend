import React, { useState } from 'react';

const MyLivestock = () => {
  const [livestock] = useState([
    {
      id: 1,
      type: 'Dairy Cow',
      breed: 'Fresian',
      count: 3,
      healthStatus: 'Healthy',
      lastVaccination: '2024-02-10',
      milk: '15 L/day',
    },
    {
      id: 2,
      type: 'Goats',
      breed: 'Galla',
      count: 5,
      healthStatus: 'Good',
      lastVaccination: '2024-02-15',
      milk: 'N/A',
    },
    {
      id: 3,
      type: 'Chicken',
      breed: 'Kuroiler',
      count: 12,
      healthStatus: 'Excellent',
      lastVaccination: '2024-03-01',
      eggs: '8/day',
    },
  ]);

  const [showAddLivestock, setShowAddLivestock] = useState(false);
  const [livestockType, setLivestockType] = useState('');

  return (
    <div className="p-2">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h3 className="m-0 text-[1.2rem] font-bold text-[#1a2e17]">
          My Livestock
        </h3>

        <button
          type="button"
          className="flex cursor-pointer items-center gap-2 rounded-[40px] border-0 bg-[#2b6e3c] px-5 py-2 font-semibold text-white transition-colors hover:bg-[#235c32]"
          onClick={() => setShowAddLivestock(!showAddLivestock)}
        >
          <i className="fas fa-plus"></i>
          Add Livestock
        </button>
      </div>

      {/* Add Livestock Form */}
      {showAddLivestock && (
        <div className="mb-6 rounded-[20px] border border-[#e2efd8] bg-[#fafef7] p-5">
          <h4 className="mb-5 text-[1.05rem] font-bold text-[#1a2e17]">
            Add New Livestock
          </h4>

          {/* First Row */}
          <div className="mb-4 grid grid-cols-1 gap-4 min-[651px]:grid-cols-2">
            {/* Livestock Type */}
            <div className="flex flex-col gap-[7px]">
              <label
                htmlFor="livestock-type"
                className="text-[0.85rem] font-semibold text-[#1a2e17]"
              >
                Livestock Type
              </label>

              <select
                id="livestock-type"
                value={livestockType}
                onChange={(e) => setLivestockType(e.target.value)}
                className="h-11 w-full cursor-pointer rounded-[10px] border-2 bg-white px-3.5 text-[0.9rem] text-[#1a2e17] outline-none transition-all focus:border-[#2b6e3c] focus:ring-[3px] focus:ring-[#2b6e3c]/12"
              >
                <option value="" disabled>
                  Select Type
                </option>
                <option value="Dairy Cow">Dairy Cow</option>
                <option value="Beef Cattle">Beef Cattle</option>
                <option value="Goats">Goats</option>
                <option value="Sheep">Sheep</option>
                <option value="Chicken">Chicken</option>
              </select>
            </div>

            {/* Breed */}
            <div className="flex flex-col gap-[7px]">
              <label
                htmlFor="breed"
                className="text-[0.85rem] font-semibold text-[#1a2e17]"
              >
                Breed
              </label>

              <input
                id="breed"
                type="text"
                placeholder="Enter breed"
                className="h-11 w-full rounded-[10px] border border-[#cddfc5] bg-white px-3.5 text-[0.9rem] text-[#1a2e17] outline-none transition-all placeholder:text-[#8a9a83] focus:border-[#2b6e3c] focus:ring-[3px] focus:ring-[#2b6e3c]/12"
              />
            </div>
          </div>

          {/* Second Row */}
          <div className="mb-4 grid grid-cols-1 gap-4 min-[651px]:grid-cols-2">
            {/* Quantity */}
            <div className="flex flex-col gap-[7px]">
              <label
                htmlFor="quantity"
                className="text-[0.85rem] font-semibold text-[#1a2e17]"
              >
                Quantity
              </label>

              <input
                id="quantity"
                type="number"
                min="1"
                placeholder="Enter quantity"
                className="h-11 w-full rounded-[10px] border border-[#cddfc5] bg-white px-3.5 text-[0.9rem] text-[#1a2e17] outline-none transition-all placeholder:text-[#8a9a83] focus:border-[#2b6e3c] focus:ring-[3px] focus:ring-[#2b6e3c]/12"
              />
            </div>

            {/* Date Acquired */}
            <div className="flex flex-col gap-[7px]">
              <label
                htmlFor="date-acquired"
                className="text-[0.85rem] font-semibold text-[#1a2e17]"
              >
                Date Acquired
              </label>

              <input
                id="date-acquired"
                type="date"
                className="h-11 w-full rounded-[10px] border border-[#cddfc5] bg-white px-3.5 text-[0.9rem] text-[#1a2e17] outline-none transition-all focus:border-[#2b6e3c] focus:ring-[3px] focus:ring-[#2b6e3c]/12"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="mt-2 flex justify-end gap-2.5 max-[650px]:[&>button]:flex-1">
            <button
              type="button"
              className="cursor-pointer rounded-[10px] border-0 bg-[#2b6e3c] px-5 py-2.5 font-semibold text-white transition-colors hover:bg-[#235c32]"
            >
              Add
            </button>

            <button
              type="button"
              className="cursor-pointer rounded-[10px] border-0 bg-[#e8eee5] px-5 py-2.5 font-semibold text-[#1a2e17] transition-colors hover:bg-[#dce6d8]"
              onClick={() => setShowAddLivestock(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Livestock Grid */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
        {livestock.map((animal) => (
          <div
            key={animal.id}
            className="flex gap-4 rounded-[20px] border border-[#e2efd8] bg-[#fafef7] p-5 transition-all hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
          >
            {/* Icon */}
            <div>
              <i
                className={`${
                  animal.type === 'Dairy Cow'
                    ? 'fas fa-cow'
                    : animal.type === 'Goats'
                      ? 'fas fa-goat'
                      : 'fas fa-dove'
                } text-[2.5rem] text-[#2b6e3c]`}
              ></i>
            </div>

            {/* Information */}
            <div className="flex-1">
              <h4 className="mb-2 text-[1.1rem] font-bold text-[#1a2e17]">
                {animal.type}
              </h4>

              <p className="my-1 text-[0.8rem] text-[#5e7254]">
                Breed: {animal.breed}
              </p>

              <p className="my-1 text-[0.8rem] text-[#5e7254]">
                Count: {animal.count}
              </p>

              <p className="my-1 text-[0.8rem] text-[#5e7254]">
                Health: {animal.healthStatus}
              </p>

              <p className="my-1 text-[0.8rem] text-[#5e7254]">
                Last Vaccination: {animal.lastVaccination}
              </p>

              {animal.milk && (
                <p className="my-1 text-[0.8rem] text-[#5e7254]">
                  Milk: {animal.milk}
                </p>
              )}

              {animal.eggs && (
                <p className="my-1 text-[0.8rem] text-[#5e7254]">
                  Eggs: {animal.eggs}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyLivestock;