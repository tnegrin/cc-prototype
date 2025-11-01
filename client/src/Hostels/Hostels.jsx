import { useState } from 'react';
import { Container, Title, SimpleGrid, Box, Text } from '@mantine/core';
import { Head } from '@unhead/react';

const HOSTEL_NAMES = ['Sunset Hostel', 'Ocean View Lodge', 'Mountain Retreat', 'City Center Hostel'];

function Hostels () {
  // Initialize 4 hostels, each with 10 beds
  // Randomly assign availability (true = available/green, false = unavailable/red)
  const [hostels, setHostels] = useState(() =>
    HOSTEL_NAMES.map(name => ({
      name,
      beds: Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        available: Math.random() > 0.5 // Random availability
      }))
    }))
  );

  const handleBedClick = (hostelIndex, bedId) => {
    setHostels(prevHostels => {
      const newHostels = [...prevHostels];
      const hostel = { ...newHostels[hostelIndex] };
      const beds = [...hostel.beds];
      const bedIndex = beds.findIndex(bed => bed.id === bedId);

      // Only allow clicking on available beds
      if (bedIndex !== -1 && beds[bedIndex].available) {
        beds[bedIndex] = { ...beds[bedIndex], available: false };
        hostel.beds = beds;
        newHostels[hostelIndex] = hostel;
      }

      return newHostels;
    });
  };

  return (
    <>
      <Head>
        <title>Hostels</title>
      </Head>
      <Container>
        <Title mb="xl">Select a Bed</Title>

        {hostels.map((hostel, hostelIndex) => (
          <Box key={hostelIndex} mb="xl">
            <Title order={3} mb="md">{hostel.name}</Title>
            <SimpleGrid cols={10} spacing="sm" mb="xl">
              {hostel.beds.map((bed) => (
                <Box
                  key={bed.id}
                  onClick={() => handleBedClick(hostelIndex, bed.id)}
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: bed.available ? '#51cf66' : '#ff6b6b',
                    border: '2px solid #333',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: bed.available ? 'pointer' : 'not-allowed',
                    transition: 'transform 0.2s, background-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    if (bed.available) {
                      e.currentTarget.style.transform = 'scale(1.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                  title={bed.available ? `Bed ${bed.id} - Available (Click to select)` : `Bed ${bed.id} - Unavailable`}
                >
                  <Text size="sm" c="white" fw={700}>
                    {bed.id}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>
          </Box>
        ))}
      </Container>
    </>
  );
}

export default Hostels;

