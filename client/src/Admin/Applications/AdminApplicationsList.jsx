import React, { useMemo } from 'react';
import { Container, Stack, Title, Table, Badge, Accordion } from '@mantine/core';
import { useQuery } from '@tanstack/react-query';
import { Head } from '@unhead/react';

import Api from '../../Api';

function AdminApplicationsList () {
  // Fetch all applications (we'll use a large perPage or fetch multiple pages)
  const { data: response, isLoading } = useQuery({
    queryKey: ['applications', 'admin'],
    queryFn: () => Api.applications.index(1, { perPage: 1000 }),
  });

  const applications = response?.data || [];

  // Group applications by treatment center
  const groupedByCenter = useMemo(() => {
    const grouped = {};
    applications.forEach((app) => {
      const centerId = app.treatmentCenter?.id || 'unknown';
      const centerName = app.treatmentCenter?.name || 'Unknown Treatment Center';
      if (!grouped[centerId]) {
        grouped[centerId] = {
          center: app.treatmentCenter,
          centerName,
          applications: [],
        };
      }
      grouped[centerId].applications.push(app);
    });
    return grouped;
  }, [applications]);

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

  const getStatusCounts = (apps) => {
    const counts = { pending: 0, approved: 0, denied: 0 };
    apps.forEach((app) => {
      counts[app.status] = (counts[app.status] || 0) + 1;
    });
    return counts;
  };

  return (
    <>
      <Head>
        <title>Applications Summary</title>
      </Head>
      <Container>
        <Stack>
          <Title>Applications Summary</Title>
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <Accordion>
              {Object.values(groupedByCenter)
                .sort((a, b) => a.centerName.localeCompare(b.centerName))
                .map((group) => {
                  const counts = getStatusCounts(group.applications);
                  return (
                    <Accordion.Item key={group.center?.id || 'unknown'} value={group.center?.id || 'unknown'}>
                      <Accordion.Control>
                        <Stack gap={4}>
                          <Title order={4}>{group.centerName}</Title>
                          <div>
                            <Badge color='yellow' mr='xs'>
                              Pending: {counts.pending}
                            </Badge>
                            <Badge color='green' mr='xs'>
                              Approved: {counts.approved}
                            </Badge>
                            <Badge color='red'>
                              Denied: {counts.denied}
                            </Badge>
                          </div>
                        </Stack>
                      </Accordion.Control>
                      <Accordion.Panel>
                        <Table>
                          <Table.Thead>
                            <Table.Tr>
                              <Table.Th>Client Name</Table.Th>
                              <Table.Th>Outreach Worker</Table.Th>
                              <Table.Th>Status</Table.Th>
                              <Table.Th>Submitted</Table.Th>
                              <Table.Th>Reviewed</Table.Th>
                            </Table.Tr>
                          </Table.Thead>
                          <Table.Tbody>
                            {group.applications
                              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                              .map((app) => (
                                <Table.Tr key={app.id}>
                                  <Table.Td>{app.client?.name || 'N/A'}</Table.Td>
                                  <Table.Td>{app.outreachWorker?.name || 'N/A'}</Table.Td>
                                  <Table.Td>
                                    <Badge color={getStatusColor(app.status)}>
                                      {app.status}
                                    </Badge>
                                  </Table.Td>
                                  <Table.Td>
                                    {new Date(app.createdAt).toLocaleDateString()}
                                  </Table.Td>
                                  <Table.Td>
                                    {app.reviewedAt
                                      ? new Date(app.reviewedAt).toLocaleDateString()
                                      : '-'}
                                  </Table.Td>
                                </Table.Tr>
                              ))}
                          </Table.Tbody>
                        </Table>
                      </Accordion.Panel>
                    </Accordion.Item>
                  );
                })}
            </Accordion>
          )}
        </Stack>
      </Container>
    </>
  );
}

export default AdminApplicationsList;

