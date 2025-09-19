// Debug version of server.js with better error handling
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

try {
  console.log('Starting server...');
  require('./server.js');
} catch (error) {
  console.error('Error starting server:', error);
  process.exit(1);
}