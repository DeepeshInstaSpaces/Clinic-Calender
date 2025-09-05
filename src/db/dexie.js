import Dexie from 'dexie';

// Create your database
export const db = new Dexie('ClinicVisitDB');

// Define schema
db.version(1).stores({
        appointments: '++id, doctor, start, end'

});

// example for stores obj
// {
//     food: '++id, name, quantity, price'
// }


// Example functions
export const addVisit = async (checkInTime) => {
    // ADD CODE HERE
    try {
        const id = await db.appointments.add({
            doctor,
            start: start.toISOString(),
            end: end.toISOString(),
        });

        return id;
    } catch (error) {
        console.error('Error adding appointment:', error);
        throw error;
    }

};

export const checkOutVisit = async (id, checkOutTime, notes) => {
    // ADD CODE HERE
    try {
        await db.appointments.update(id, {
            end: checkOutTime.toISOString(),
            notes,
        });

    } catch (error) {
        console.error('Error updating appointment:', error);
        throw error;

    }
};

export const getAllVisits = async () => {
    // ADD CODE HERE
    try {
        const all = await db.appointments.toArray();
        return all.map(appt => ({
            ...appt,
            start: new Date(appt.start),
            end: new Date(appt.end),
        }));

    } catch (error) {
        console.error('Error fetching appointments:', error);
        throw error;
    }
};





