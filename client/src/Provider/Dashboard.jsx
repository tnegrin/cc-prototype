import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router';
import { Alert, Badge, Button, Container, Group, Modal, Select, Stack, Table, Textarea, Title } from '@mantine/core';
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

  // Fetch all treatment centers for selection
  const { data: centersResponse } = useQuery({
    queryKey: ['treatment-centers'],
    queryFn: () => Api.treatmentCenters.index(1),
  });
  const allCenters = centersResponse?.data || [];

  // Get the selected treatment center details
  const selectedCenter = allCenters.find(c => c.id === treatmentCenterId);

  const [page, setPage] = React.useState(1);
  const { data: response, isLoading } = useQuery({
    queryKey: ['applications', 'provider', page, treatmentCenterId],
    queryFn: () => Api.applications.index(page, {
      treatmentCenterId: treatmentCenterId || undefined,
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
        <title>Provider</title>
      </Head>
      <Container>
        <Stack>
          <Group justify='space-between' align='flex-start'>
            <div>
              {selectedCenter && (
                <Group mt='xs' gap='md'>
                  <div>
                    <strong>Treatment Center:</strong> {selectedCenter.name}
                  </div>
                  <div>
                    <strong>Available Beds:</strong> <Badge color={selectedCenter.availableBeds > 0 ? 'green' : 'red'}>{selectedCenter.availableBeds}</Badge>
                  </div>
                  <div>
                    <strong>Reserved Beds:</strong> {selectedCenter.reservedBeds}
                  </div>
                </Group>
              )}
            </div>
            {treatmentCenterId && (
              <Button component={Link} to={`/provider/capacity?centerId=${treatmentCenterId}`}>
                Update Capacity
              </Button>
            )}
          </Group>
          
          <Select
            label='Select Treatment Center'
            placeholder='Choose a treatment center'
            data={allCenters.map(c => ({ value: c.id, label: c.name }))}
            value={treatmentCenterId || null}
            onChange={(value) => {
              if (value) {
                setSearchParams({ centerId: value });
              } else {
                setSearchParams({});
              }
            }}
            searchable
            clearable
          />

          {flash && <Alert>{flash}</Alert>}
          {!treatmentCenterId && (
            <Alert>Please select a treatment center to view applications.</Alert>
          )}
          {isLoading ? (
            <div>Loading...</div>
          ) : treatmentCenterId ? (
            <>
              <Table>
                <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Client Name</Table.Th>
                      <Table.Th>Outreach Worker</Table.Th>
                      <Table.Th>Submitted</Table.Th>
                      <Table.Th>Status</Table.Th>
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
                        {app.status === 'pending' ? (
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
                        ) : (
                          <Badge color={app.status === 'approved' ? 'green' : 'red'}>
                            {app.status === 'approved' ? 'Approved' : 'Denied'}
                          </Badge>
                        )}
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
              <Pagination page={page} lastPage={lastPage} setPage={setPage} />
            </>
          ) : (
            <Alert>No treatment center selected. Please select a treatment center above.</Alert>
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
            <div><strong>Client:</strong> {selectedApplication.client?.name || 'N/A'}</div>
            <div><strong>Outreach Worker:</strong> {selectedApplication.outreachWorker?.name || 'N/A'}</div>
            {selectedApplication.outreachWorker?.team && (
              <div><strong>Team:</strong> {selectedApplication.outreachWorker.team}</div>
            )}
            {selectedApplication.outreachWorker?.contactInfo && (
              <div><strong>Contact:</strong> {selectedApplication.outreachWorker.contactInfo}</div>
            )}
            <div><strong>Treatment Center:</strong> {selectedApplication.treatmentCenter?.name || 'N/A'}</div>
            {selectedApplication.client?.description && (
              <div><strong>Description:</strong> {selectedApplication.client.description}</div>
            )}
            {selectedApplication.client?.qualifications && (
              <div><strong>Qualifications:</strong> {selectedApplication.client.qualifications}</div>
            )}
            {selectedApplication.client?.servicesNeeded && (
              <div><strong>Services Needed:</strong> {selectedApplication.client.servicesNeeded}</div>
            )}
            {selectedApplication.client?.pets && (
              <div><strong>Has Pets:</strong> Yes</div>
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
                  const notes = notesInput?.value?.trim() || null;
                  handleSubmitReview(notes);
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

