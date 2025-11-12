import * as Location from 'expo-location';

/**
 * Request location permissions
 */
export async function requestLocationPermissions(): Promise<boolean> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      return false;
    }
    
    // Request background permission if needed
    const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
    return backgroundStatus === 'granted';
  } catch (error) {
    console.error('Error requesting location permissions:', error);
    return false;
  }
}

/**
 * Get current location
 */
export async function getCurrentLocation(): Promise<Location.LocationObject | null> {
  try {
    // Check if location services are enabled
    try {
      const enabled = await Location.hasServicesEnabledAsync();
      if (!enabled) {
        console.warn('Location services are disabled on this device');
        return null;
      }
    } catch (checkError) {
      // If check fails, continue anyway - getCurrentPositionAsync will handle it
    }

    const hasPermission = await requestLocationPermissions();
    
    if (!hasPermission) {
      console.warn('Location permissions not granted');
      return null;
    }
    
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
      timeout: 10000, // 10 second timeout
      maximumAge: 300000, // Accept location up to 5 minutes old
    });
    
    return location;
  } catch (error: any) {
    // Handle specific error codes
    if (error?.code === 'ERR_LOCATION_UNAVAILABLE' || error?.code === 'E_LOCATION_UNAVAILABLE') {
      console.warn('Location unavailable - this may happen on simulators or when GPS is disabled:', error.message);
    } else {
      console.error('Error getting location:', error);
    }
    return null;
  }
}

/**
 * Check if location permissions are granted
 */
export async function hasLocationPermissions(): Promise<boolean> {
  try {
    const { status } = await Location.getForegroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    return false;
  }
}

