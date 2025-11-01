import { Link } from 'react-router';
import { Badge, Button, Container, Stack, Table, Title } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { Head } from '@unhead/react';
import React from 'react';

import Api from '../Api';
import Pagination from '../Components/Pagination';

function Dashboard () {
  const [page, setPage] = React.useState(1);
  const { data: response, isLoading } = useQuery({
    queryKey: ['treatment-centers', page],
    queryFn: () => Api.treatmentCenters.index(page),
  });

  const treatmentCenters = response?.data || [];
  const lastPage = response ? Api.calculateLastPage(response, page) : 1;

  return (
    <>
      <Head>
        <title>Outreach Worker Dashboard</title>
      </Head>
      <Container>
        <Stack>
          <Title>Available Treatment Centers</Title>
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <>
              <div style={{ overflowX: 'auto', width: '100%' }}>
                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Name</Table.Th>
                      <Table.Th>Location</Table.Th>
                      <Table.Th>Available Beds</Table.Th>
                      <Table.Th>Services</Table.Th>
                      <Table.Th>Actions</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {treatmentCenters.map((center) => (
                      <Table.Tr key={center.id}>
                        <Table.Td>{center.name}</Table.Td>
                        <Table.Td>{center.location}</Table.Td>
                        <Table.Td>
                          <Badge color={center.availableBeds > 0 ? 'green' : 'red'}>
                            {center.availableBeds}
                          </Badge>
                        </Table.Td>
                        <Table.Td>{center.servicesOffered || 'N/A'}</Table.Td>
                        <Table.Td>
                          <Button
                            component={Link}
                            to={`/outreach/apply?centerId=${center.id}`}
                            variant='subtle'
                            size='xs'
                            disabled={center.availableBeds === 0}
                          >
                            Apply
                          </Button>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </div>
              <Pagination page={page} lastPage={lastPage} setPage={setPage} />
            </>
          )}
        </Stack>
      </Container>
    </>
  );
}

export default Dashboard;

