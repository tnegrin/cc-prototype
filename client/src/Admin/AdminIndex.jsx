import { Link } from 'react-router';
import { Button, Container, Stack } from '@mantine/core';
import { Head } from '@unhead/react';

function AdminIndex () {
  return (
    <>
      <Head>
        <title>Admin</title>
      </Head>
      <Container>
        <Stack gap='md' mt='md'>
          <Button component={Link} to='/admin/applications' size='lg' fullWidth>
            Applications
          </Button>
          <Button component={Link} to='/admin/users' size='lg' fullWidth>
            Users
          </Button>
          <Button component={Link} to='/admin/treatment-centers' size='lg' fullWidth>
            Treatment Centers
          </Button>
        </Stack>
      </Container>
    </>
  );
}

export default AdminIndex;

