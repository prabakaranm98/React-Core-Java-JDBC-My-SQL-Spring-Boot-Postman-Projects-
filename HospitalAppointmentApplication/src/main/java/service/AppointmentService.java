package service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Service;

import com.example.demo.exception.AppointmentNotFoundException;
import com.example.demo.model.Appointment;

@Service
public class AppointmentService {

    private final Map<Long, Appointment> appointmentStore = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public Appointment bookAppointment(Appointment appointment) {
        appointment.setAppointmentId(idGenerator.getAndIncrement());
        appointmentStore.put(appointment.getAppointmentId(), appointment);
        return appointment;
    }

    public List<Appointment> getAllAppointments() {
        return new ArrayList<>(appointmentStore.values());
    }

    public Appointment getAppointmentById(Long id) {
        Appointment appointment = appointmentStore.get(id);
        if (appointment == null) {
            throw new AppointmentNotFoundException("Appointment not found with id: " + id);
        }
        return appointment;
    }

    public Appointment updateAppointment(Long id, Appointment updated) {
        getAppointmentById(id); // throws exception if not found
        updated.setAppointmentId(id);
        appointmentStore.put(id, updated);
        return updated;
    }

    public void cancelAppointment(Long id) {
        getAppointmentById(id); // throws exception if not found
        appointmentStore.remove(id);
    }
}
