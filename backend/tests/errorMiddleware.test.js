import { jest } from '@jest/globals';
import { errorHandler } from '../middleware/errorMiddleware.js';

describe('errorMiddleware', () => {
  let mockRequest;
  let mockResponse;
  let mockNext;

  beforeEach(() => {
    mockRequest = {};
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    mockNext = jest.fn();
    process.env.NODE_ENV = 'development';
  });

  it('should return 500 if statusCode is 200', () => {
    const error = new Error('Test error');
    mockResponse.statusCode = 200;

    errorHandler(error, mockRequest, mockResponse, mockNext);

    expect(mockResponse.status).toHaveBeenCalledWith(500);
    expect(mockResponse.json).toHaveBeenCalledWith({
      message: 'Test error',
      stack: error.stack,
    });
  });

  it('should return the original statusCode if it is not 200', () => {
    const error = new Error('Not found error');
    mockResponse.statusCode = 404;

    errorHandler(error, mockRequest, mockResponse, mockNext);

    expect(mockResponse.status).toHaveBeenCalledWith(404);
    expect(mockResponse.json).toHaveBeenCalledWith({
      message: 'Not found error',
      stack: error.stack,
    });
  });
  
  it('should hide stack trace in production', () => {
    process.env.NODE_ENV = 'production';
    const error = new Error('Test error');
    mockResponse.statusCode = 400;

    errorHandler(error, mockRequest, mockResponse, mockNext);

    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      message: 'Test error',
      stack: '🥞',
    });
  });
});
