import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Alert, Button, Container, Fieldset, Group, Stack, Textarea, TextInput, Title, Select, Checkbox } from '@mantine/core';
import { isNotEmpty, useForm } from '@mantine/form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Head } from '@unhead/react';

import Api from '../Api';

function ApplicationForm () {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const centerId = searchParams.get('centerId');
  const queryClient = useQueryClient();

  // Fetch treatment centers for dropdown
  const { data: centersResponse } = useQuery({
    queryKey: ['treatment-centers'],
    queryFn: () => Api.treatmentCenters.index(1),
  });
  const centers = centersResponse?.data || [];

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: {
      // Client info
      clientName: '',
      clientIdentifier: '',
      clientDescription: '',
      clientPets: false,
      clientQualifications: '',
      clientServicesNeeded: '',
      // Outreach worker info
      outreachWorkerName: '',
      outreachWorkerTeam: '',
      outreachWorkerContactInfo: '',
      // Application info
      treatmentCenterId: centerId || '',
      outreachWorkerId: '', // Will be created or fetched
      notes: '',
    },
    validate: {
      clientName: isNotEmpty('Client name is required.'),
      outreachWorkerName: isNotEmpty('Outreach worker name is required.'),
      treatmentCenterId: isNotEmpty('Treatment center is required.'),
    },
  });

  const [clientId, setClientId] = useState(null);
  const [outreachWorkerId, setOutreachWorkerId] = useState(null);

  // Create client mutation
  const createClientMutation = useMutation({
    mutationFn: (data) => Api.clients.create(data),
    onSuccess: (response) => {
      setClientId(response.data.id);
    },
  });

  // Create outreach worker or use existing (simplified - in real app might need lookup)
  const createOutreachWorkerMutation = useMutation({
    mutationFn: async (data) => {
      // For MVP, we'll create a new outreach worker each time
      // In production, you'd want to lookup by name/team
      return { id: 'temp-id' }; // This needs proper implementation
    },
    onSuccess: (response) => {
      setOutreachWorkerId(response.id);
    },
  });

  // Create application mutation
  const createApplicationMutation = useMutation({
    mutationFn: (data) => Api.applications.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      queryClient.invalidateQueries({ queryKey: ['treatment-centers'] });
      navigate('/outreach/applications', { state: { flash: 'Application submitted successfully!' } });
    },
    onError: (errors) => form.setErrors(errors),
  });

  const handleSubmit = async (values) => {
    try {
      // First create client
      const clientData = {
        name: values.clientName,
        identifier: values.clientIdentifier?.trim() || null,
        description: values.clientDescription?.trim() || null,
        pets: values.clientPets ?? false,
        qualifications: values.clientQualifications?.trim() || null,
        servicesNeeded: values.clientServicesNeeded?.trim() || null,
      };
      const clientResponse = await createClientMutation.mutateAsync(clientData);
      const newClientId = clientResponse.data.id;

      // Create outreach worker (simplified - in production would lookup)
      const workerData = {
        name: values.outreachWorkerName,
        team: values.outreachWorkerTeam?.trim() || null,
        contactInfo: values.outreachWorkerContactInfo?.trim() || null,
      };
      const workerResponse = await Api.outreachWorkers.create(workerData);
      const newWorkerId = workerResponse.data.id;

      // Then create application
      const applicationData = {
        clientId: newClientId,
        treatmentCenterId: values.treatmentCenterId,
        outreachWorkerId: newWorkerId,
        notes: values.notes?.trim() || null,
      };
      await createApplicationMutation.mutateAsync(applicationData);
    } catch (error) {
      form.setErrors(error);
    }
  };

  return (
    <>
      <Head>
        <title>Submit Application</title>
      </Head>
      <Container>
        <Title mb='md'>Submit Application</Title>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Fieldset
            disabled={createApplicationMutation.isPending || createClientMutation.isPending}
            variant='unstyled'
          >
            <Stack w={{ base: '100%', xs: 600 }}>
              {form.errors?._form && <Alert color='red'>{form.errors._form}</Alert>}

              <Select
                {...form.getInputProps('treatmentCenterId')}
                key={form.key('treatmentCenterId')}
                label='Treatment Center'
                required
                data={centers.map(c => ({ value: c.id, label: c.name }))}
                searchable
              />

              <Title order={3}>Client Information</Title>
              <TextInput
                {...form.getInputProps('clientName')}
                key={form.key('clientName')}
                label='Client Name'
                required
              />
              <TextInput
                {...form.getInputProps('clientIdentifier')}
                key={form.key('clientIdentifier')}
                label='Client Identifier (optional)'
              />
              <Textarea
                {...form.getInputProps('clientDescription')}
                key={form.key('clientDescription')}
                label='Description'
                rows={3}
              />
              <Checkbox
                {...form.getInputProps('clientPets', { type: 'checkbox' })}
                key={form.key('clientPets')}
                label='Has Pets'
              />
              <Textarea
                {...form.getInputProps('clientQualifications')}
                key={form.key('clientQualifications')}
                label='Qualifications'
                rows={3}
              />
              <Textarea
                {...form.getInputProps('clientServicesNeeded')}
                key={form.key('clientServicesNeeded')}
                label='Services Needed'
                rows={3}
              />

              <Title order={3}>Outreach Worker Information</Title>
              <TextInput
                {...form.getInputProps('outreachWorkerName')}
                key={form.key('outreachWorkerName')}
                label='Your Name'
                required
              />
              <TextInput
                {...form.getInputProps('outreachWorkerTeam')}
                key={form.key('outreachWorkerTeam')}
                label='Team (optional)'
              />
              <TextInput
                {...form.getInputProps('outreachWorkerContactInfo')}
                key={form.key('outreachWorkerContactInfo')}
                label='Contact Info (optional)'
              />

              <Title order={3}>Application Details</Title>
              <Textarea
                {...form.getInputProps('notes')}
                key={form.key('notes')}
                label='Notes (optional)'
                rows={3}
              />

              <Group>
                <Button
                  disabled={createApplicationMutation.isPending || createClientMutation.isPending}
                  type='submit'
                >
                  Submit Application
                </Button>
                <Button variant='subtle' onClick={() => navigate('/outreach')}>
                  Cancel
                </Button>
              </Group>
            </Stack>
          </Fieldset>
        </form>
      </Container>
    </>
  );
}

export default ApplicationForm;

