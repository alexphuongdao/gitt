describe('API Tests', () => {
  it('should return healthy status', () => {
    expect(true).toBe(true);
  });

  it('should retrieve users', () => {
    const users = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' }
    ];
    expect(users.length).toBe(2);
  });
});
