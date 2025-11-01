import React from 'react';
import { Link, useLocation } from 'react-router';
import { Alert, Badge, Button, Container, Group, Stack, Table, Title } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { Head } from '@unhead/react';

import Api from '../../Api';
import Pagination from '../../Components/Pagination';

function TreatmentCentersList () {
  const location = useLocation();
  const flash = location.state?.flash;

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
        <title>Treatment Centers</title>
      </Head>
      <Container>
        <Stack>
          <Group justify='space-between'>
            <Title>Treatment Centers</Title>
            <Button component={Link} to='/admin/treatment-centers/new'>
              Create Treatment Center
            </Button>
          </Group>
          {flash && <Alert>{flash}</Alert>}
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <>
              <Table.ScrollContainer>
                <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Name</Table.Th>
                      <Table.Th>Location</Table.Th>
                      <Table.Th>Available Beds</Table.Th>
                      <Table.Th>Reserved Beds</Table.Th>
                      <Table.Th>Total Beds</Table.Th>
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
                        <Table.Td>{center.reservedBeds}</Table.Td>
                        <Table.Td>{center.availableBeds + center.reservedBeds}</Table.Td>
                        <Table.Td>
                          <Button
                            component={Link}
                            to={`/admin/treatment-centers/${center.id}`}
                            variant='subtle'
                            size='xs'
                          >
                            View
                          </Button>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </Table.ScrollContainer>
              <Pagination page={page} lastPage={lastPage} setPage={setPage} />
            </>
          )}
        </Stack>
      </Container>
    </>
  );
}

export default TreatmentCentersList;

