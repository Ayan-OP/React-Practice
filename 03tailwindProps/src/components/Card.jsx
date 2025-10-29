export default function Card({ channel, someObj: {name="Ayan",channelOP="olio",course="dummy"}={}, someArr=[] }) {
  console.log("Props received in Card component:");
  console.log("Channel:", channel);
  console.log("Some Object:", {name,channelOP,course});
  console.log("Some Array:", someArr);

  return (
    <div className="w-72 flex flex-col rounded-xl overflow-hidden bg-gray-900 text-white shadow-lg mt-3">
      {/* Image Section */}
      <img
        src="https://media4.giphy.com/media/1gbqIc1fK8QgR3bHL7/giphy.gif?cid=790b7611a2f696d51a46ce892e420e77735707466a4abd3b&rid=giphy.gif&ct=g"
        alt="Bored Ape"
        className="w-full h-60 object-cover"
      />

      {/* Content Section */}
      <div className="flex flex-col gap-2 px-4 py-4 bg-black">
        <div className="flex justify-between items-center">
          <h1 className="text-sm text-cyan-50 font-semibold leading-tight whitespace-nowrap">
            {channel}
          </h1>
          <span className="text-sm font-bold text-gray-300 whitespace-nowrap">
            Price
          </span>
        </div>

        <div className="flex justify-between text-sm text-gray-400 font-mono">
          <p>#345</p>
          <p>0.01</p>
        </div>
      </div>
    </div>
  );
}
