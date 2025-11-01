import React from 'react';
import { useLocation } from 'react-router';
import { Alert, Badge, Container, Stack, Table, Title } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { Head } from '@unhead/react';

import Api from '../Api';
import Pagination from '../Components/Pagination';

function ApplicationsList () {
  const location = useLocation();
  const flash = location.state?.flash;

  const [page, setPage] = React.useState(1);
  const { data: response, isLoading } = useQuery({
    queryKey: ['applications', 'outreach', page],
    queryFn: () => Api.applications.index(page), // Show all applications regardless of status
  });

  const applications = response?.data || [];
  const lastPage = response ? Api.calculateLastPage(response, page) : 1;

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'green';
      case 'denied':
        return 'red';
      default:
        return 'yellow';
    }
  };

  return (
    <>
      <Head>
        <title>My Applications</title>
      </Head>
      <Container>
        <Stack>
          <Title>My Applications</Title>
          {flash && <Alert>{flash}</Alert>}
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <>
              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Treatment Center</Table.Th>
                    <Table.Th>Client Name</Table.Th>
                    <Table.Th>Status</Table.Th>
                    <Table.Th>Submitted</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {applications.map((app) => (
                    <Table.Tr key={app.id}>
                      <Table.Td>{app.treatmentCenter?.name || 'N/A'}</Table.Td>
                      <Table.Td>{app.client?.name || 'N/A'}</Table.Td>
                      <Table.Td>
                        <Badge color={getStatusColor(app.status)}>
                          {app.status}
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        {new Date(app.createdAt).toLocaleDateString()}
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
              <Pagination page={page} lastPage={lastPage} setPage={setPage} />
            </>
          )}
        </Stack>
      </Container>
    </>
  );
}

export default ApplicationsList;

