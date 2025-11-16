import { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import { v4 as uuid } from 'uuid';
import type { Trip as TripType } from '../types';
import { getTrips, saveTrips } from '../utils/storage';

function Trip() {
    const navigate = useNavigate();
    const [trips, setTrips] = useState<TripType[]>(getTrips());
    const [newTrip, setNewTrip] = useState("");

    const addTrip = () => {
        if (!newTrip) return;
        const updatedTrips = [...trips, { id: uuid(), name: newTrip, members: [] }];
        setTrips(updatedTrips);
        saveTrips(updatedTrips);
        setNewTrip("");
    };

    const removeTrip = (id: string) => {
        const updatedTrips = trips.filter(t => t.id !== id);
        setTrips(updatedTrips);
        saveTrips(updatedTrips);
    };

    function expenses(id: string) {
        navigate(`/expenses?tripId=${id}`);
    }
    return (
        <div className='h-[600px] bg-green-600'>
            <div className='p-5 flex justify-center text-white text-4xl'>
                <p className=''>Trip Details</p>
            </div>
            <div className='flex gap-4 justify-center p-7'>
                <input className='w-[800px] px-2 py-2 placeholder-gray-400 rounded-lg border border-gray-300 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500' value={newTrip} onChange={(e) => setNewTrip(e.target.value)} type="text" placeholder="Track new trip's expense" />
                <button onClick={addTrip} className='border rounded-lg p-2 hover:bg-blue-400 focus:outline-none hover:ring-2 hover:ring-blue-500'>Add</button>
            </div>

            <div className='mt-5'>
                <div>
                    <p className='text-center text-lg'>Previous trip details</p>
                </div>
                <div>
                    <ul className='flex flex-col gap-4 p-4 m-auto w-[750px]'>
                        {trips.map(t => (
                            <li key={t.id} className='flex justify-between items-center bg-white p-3 rounded-lg shadow-md'>
                                <span onClick={() => expenses(t.id)} className='cursor-pointer'>{t.name}</span>
                                <button onClick={() => removeTrip(t.id)} className='bg-red-400 p-1 rounded'>Delete</button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Trip