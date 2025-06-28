import { LiteraryPlace } from './literary-place';

describe('LiteraryPlace', () => {
  it('should create an instance', () => {
    const place: LiteraryPlace = {
      location_name: 'Test Location',
      location_type: 'city',
      country: 'Test Country',
      quotes: []
    };
    expect(place).toBeTruthy();
  });
});
