
const STORAGE_KEY = 'hostelRooms';

const defaultRooms = [
  { id: 'Room 1a', bookedBy: null },
  { id: 'Room 1b', bookedBy: null },
  { id: 'Room 2a', bookedBy: null },
  { id: 'Room 2b', bookedBy: null },
  { id: 'Room 3a', bookedBy: null },
  { id: 'Room 3b', bookedBy: null },
  { id: 'Room 4a', bookedBy: null },
  { id: 'Room 4b', bookedBy: null },
  { id: 'Room 5a', bookedBy: null },
  { id: 'Room 5b', bookedBy: null },
  { id: 'Room 6a', bookedBy: null },
  { id: 'Room 6b', bookedBy: null },
  { id: 'Room 7a', bookedBy: null },
  { id: 'Room 7b', bookedBy: null },
  { id: 'Room 8a', bookedBy: null },
  { id: 'Room 8b', bookedBy: null },
  { id: 'Room 9a', bookedBy: null },
  { id: 'Room 9b', bookedBy: null },
  { id: 'Room 10a', bookedBy: null },
  { id: 'Room 10b', bookedBy: null },
  { id: 'Room 11a', bookedBy: null },
  { id: 'Room 11b', bookedBy: null },
  { id: 'Room 12a', bookedBy: null },
  { id: 'Room 12b', bookedBy: null },
  { id: 'Room 13a', bookedBy: null },
  { id: 'Room 13b', bookedBy: null },
  { id: 'Room 14a', bookedBy: null },
  { id: 'Room 14b', bookedBy: null },
  { id: 'Room 15a', bookedBy: null },
  { id: 'Room 15b', bookedBy: null },
  { id: 'Room 16a', bookedBy: null },
  { id: 'Room 16b', bookedBy: null },
];

function getRooms() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultRooms));
    return defaultRooms;
  }
  return JSON.parse(saved);
}

function bookRoom(roomId) {
  const regNumber = document.getElementById('regInput').value.trim();
  if (!regNumber) {
    alert('Please enter your registration number first.');
    return;
  }

  const rooms = getRooms();

  for (let i = 0; i < rooms.length; i++) {
    const room = rooms[i];
    if (room.bookedBy === regNumber) {
      alert(`(${regNumber}) has already booked ${room.id}.`);
      return;
    }
  }

  const room = rooms.find(r => r.id === roomId);
  if (room && !room.bookedBy) {
    room.bookedBy = regNumber;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rooms));
    renderRooms();
  }
}

function renderRooms() {
  const rooms = getRooms();
  const roomList = document.getElementById('roomList');
  roomList.innerHTML = '';

  rooms.forEach(room => {
    const isBooked = room.bookedBy !== null;
    const div = document.createElement('div');
    div.className = `room ${isBooked ? 'booked' : 'available'}`;
    div.innerHTML = `
      <div>
        <strong>${room.id}</strong><br />
        <small>${isBooked ? `Booked by: ${room.bookedBy}` : 'Available'}</small>
      </div>
      <button ${isBooked ? 'disabled' : ''} onclick="bookRoom('${room.id}')">
        ${isBooked ? 'Unavailable' : 'Book Room'}
      </button>`;
    roomList.appendChild(div);
  });
}

function resetBookings() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultRooms));
  renderRooms();
}

// Initial render when the page loads
renderRooms();
