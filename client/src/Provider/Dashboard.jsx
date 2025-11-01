import React, { useState } from 'react';
import { useLocation, useSearchParams } from 'react-router';
import { Alert, Badge, Button, Container, Group, Modal, Stack, Table, Textarea, Title } from '@mantine/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Head } from '@unhead/react';
import { useDisclosure } from '@mantine/hooks';

import Api from '../Api';
import Pagination from '../Components/Pagination';

function Dashboard () {
  const location = useLocation();
  const flash = location.state?.flash;
  const [searchParams, setSearchParams] = useSearchParams();
  const treatmentCenterId = searchParams.get('centerId');
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const queryClient = useQueryClient();

  const [page, setPage] = React.useState(1);
  const { data: response, isLoading } = useQuery({
    queryKey: ['applications', 'provider', page, treatmentCenterId],
    queryFn: () => Api.applications.index(page, {
      treatmentCenterId: treatmentCenterId || undefined,
      status: 'pending',
    }),
  });

  const applications = response?.data || [];
  const lastPage = response ? Api.calculateLastPage(response, page) : 1;

  const reviewMutation = useMutation({
    mutationFn: ({ id, status, notes }) => Api.applications.update(id, { status, notes }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      queryClient.invalidateQueries({ queryKey: ['treatment-centers'] });
      close();
      setSelectedApplication(null);
    },
  });

  const handleReview = (application, status) => {
    setSelectedApplication({ ...application, reviewStatus: status });
    open();
  };

  const handleSubmitReview = (notes) => {
    if (selectedApplication) {
      reviewMutation.mutate({
        id: selectedApplication.id,
        status: selectedApplication.reviewStatus,
        notes,
      });
    }
  };

  return (
    <>
      <Head>
        <title>Provider Dashboard</title>
      </Head>
      <Container>
        <Stack>
          <Title>Pending Applications</Title>
          {flash && <Alert>{flash}</Alert>}
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <>
              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Client Name</Table.Th>
                    <Table.Th>Outreach Worker</Table.Th>
                    <Table.Th>Submitted</Table.Th>
                    <Table.Th>Actions</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {applications.map((app) => (
                    <Table.Tr key={app.id}>
                      <Table.Td>{app.client?.name || 'N/A'}</Table.Td>
                      <Table.Td>{app.outreachWorker?.name || 'N/A'}</Table.Td>
                      <Table.Td>
                        {new Date(app.createdAt).toLocaleDateString()}
                      </Table.Td>
                      <Table.Td>
                        <Group gap='xs'>
                          <Button
                            size='xs'
                            color='green'
                            onClick={() => handleReview(app, 'approved')}
                          >
                            Approve
                          </Button>
                          <Button
                            size='xs'
                            color='red'
                            onClick={() => handleReview(app, 'denied')}
                          >
                            Deny
                          </Button>
                        </Group>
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

      <Modal
        opened={opened}
        onClose={close}
        title={`${selectedApplication?.reviewStatus === 'approved' ? 'Approve' : 'Deny'} Application`}
      >
        {selectedApplication && (
          <Stack>
            <div><strong>Client:</strong> {selectedApplication.client?.name}</div>
            <div><strong>Treatment Center:</strong> {selectedApplication.treatmentCenter?.name}</div>
            {selectedApplication.client?.description && (
              <div><strong>Description:</strong> {selectedApplication.client.description}</div>
            )}
            {selectedApplication.client?.qualifications && (
              <div><strong>Qualifications:</strong> {selectedApplication.client.qualifications}</div>
            )}
            {selectedApplication.client?.servicesNeeded && (
              <div><strong>Services Needed:</strong> {selectedApplication.client.servicesNeeded}</div>
            )}
            <Textarea
              label='Notes'
              placeholder='Add notes about this decision'
              id='review-notes'
            />
            <Group>
              <Button
                color={selectedApplication.reviewStatus === 'approved' ? 'green' : 'red'}
                onClick={() => {
                  const notesInput = document.getElementById('review-notes');
                  handleSubmitReview(notesInput?.value || '');
                }}
                loading={reviewMutation.isPending}
              >
                Confirm {selectedApplication.reviewStatus === 'approved' ? 'Approval' : 'Denial'}
              </Button>
              <Button variant='subtle' onClick={close}>
                Cancel
              </Button>
            </Group>
          </Stack>
        )}
      </Modal>
    </>
  );
}

export default Dashboard;

