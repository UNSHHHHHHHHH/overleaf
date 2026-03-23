import 'dotenv/config';
import { createApp } from './server';
import { connectDatabase } from './config/database';

const PORT = parseInt(process.env.PORT || '5000', 10);

const main = async () => {
  await connectDatabase();
  const { httpServer } = createApp();
  httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT} (${process.env.NODE_ENV || 'development'})`);
  });
};

main().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
