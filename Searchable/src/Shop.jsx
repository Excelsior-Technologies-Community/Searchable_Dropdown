import React, { useState } from "react";

export const Shop = () => {

    const Product = [
        { id: 1, name: "Health Tracker", price: "800.00", category: "Tech" },
        { id: 2, name: "Controller", price: "800.00", category: "Tech" },
        { id: 3, name: "Headphone", price: "700.00", category: "Music" },
        { id: 4, name: "Watch", price: "120.00", category: "Fashion" },
        { id: 5, name: "Camera", price: "800.00", category: "Entertainment" },
        { id: 6, name: "Speaker", price: "800.00", category: "Music" },
        { id: 7, name: "Smartphone", price: "900.00", category: "Tech" },
        { id: 8, name: "VR Headset", price: "650.00", category: "Entertainment" },
        { id: 9, name: "Bluetooth Keyboard", price: "150.00", category: "Tech" },
        { id: 10, name: "Sunglasses", price: "80.00", category: "Fashion" },
        { id: 11, name: "Microphone", price: "300.00", category: "Music" },
        { id: 12, name: "Gaming Chair", price: "500.00", category: "Entertainment" },
    ];

    const [selectedCat, setSelectedCat] = useState([]);
    const [searchText, setSearchText] = useState("");

    const handleCategory = (cat) => {
        if (selectedCat.includes(cat)) {
            setSelectedCat(selectedCat.filter((c) => c !== cat));
        } else {
            setSelectedCat([...selectedCat, cat]);
        }
    };

    const filteredProducts = Product.filter((item) => {
        const matchCategory =
            selectedCat.length === 0 || selectedCat.includes(item.category);

        const matchSearch = item.name
            .toLowerCase()
            .includes(searchText.toLowerCase());

        return matchCategory && matchSearch;
    });

    return (
        <div className="m-5">
            <div className="flex justify-start gap-10 max-w-7xl w-full mx-auto  max-lg:flex-col">
                <div className="w-[930px] flex flex-col justify-start gap-5 max-lg:w-full">
                    <div className="flex w-full justify-between items-center bg-[#eee] shadow-lg rounded-full overflow-hidden">
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="px-5 py-4 border-none outline-0 w-full"
                        />
                        <span className="rounded-full px-5 py-4 bg-white">
                            <i className="bi bi-search"></i>
                        </span>
                    </div>

                    <div className="flex items-center justify-start flex-wrap gap-5">
                        {filteredProducts.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col gap-3 min-w-[31%] max-w-[31%] p-5 shadowCard rounded-2xl group cursor-pointer max-sm:w-full max-sm:min-w-full max-sm:max-w-full"
                            >
                                <div className="relative rounded-xl overflow-hidden">
                                    <img src={`/images/product-${item.id}.jpg`} className="w-full h-60 object-contain" alt="" />
                                    <div className="absolute top-0 left-0 w-full h-full bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300"></div>

                                    <button className="absolute flex items-center gap-2 px-4 py-2 bg-[#ed5548] bottom-4 left-1/2 -translate-x-1/2 text-white text-center opacity-0 group-hover:opacity-100 transition duration-300 translate-y-2 group-hover:translate-y-0">
                                        <i className="bi bi-cart-plus"></i>
                                        <span className="bold whitespace-nowrap text-sm">Add to cart</span>
                                    </button>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <h1 className="text-lg bold">{item.name}</h1>
                                    <span className="text-[#ED5548] bold">${item.price}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="w-1/3 flex flex-col gap-5 max-lg:w-full">
                    <div className="flex flex-col gap-5 border border-[#e2e2e2] rounded-lg p-5">
                        <h1 className="text-lg bold uppercase border-b pb-2 border-[#e2e2e2]">
                            Categories
                        </h1>

                        <div className="flex flex-col gap-3 text-[#8b8b8b] medium">
                            {["Tech", "Fashion", "Entertainment", "Music"].map((cat) => (
                                <label key={cat} className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={selectedCat.includes(cat)}
                                        onChange={() => handleCategory(cat)}
                                    />
                                    <span>{cat}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};
