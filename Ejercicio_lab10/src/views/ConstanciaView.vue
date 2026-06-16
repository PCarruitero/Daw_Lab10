<script setup>
import { ref, onMounted, computed } from "vue";
import { useRoute } from "vue-router";
import api from "../services/api";

const route = useRoute();
const cui = route.params.cui;

const enrollments = ref([]);

onMounted(async () => {
  try {
    const response = await api.get(
      `/enrollment-certificate/?cui=${cui}`
    );

    enrollments.value = response.data.results;
  } catch (error) {
    console.error(error);
  }
});

const student = computed(() => {
  if (enrollments.value.length === 0) return null;
  return enrollments.value[0].student;
});

</script>

<template>
  <div class="container">

    <h1>CONSTANCIA DE MATRÍCULA DE LABORATORIO</h1>

    <h2>Escuela Profesional de Ingeniería de Sistemas EPIS</h2>

    <p class="fecha">
      Emitido el: {{ new Date().toLocaleDateString() }}
    </p>

    <hr>

    <div v-if="student">

      <div class="section-title">
        DATOS DEL ALUMNO
      </div>

      <div class="student-info">
        <p><strong>C.U.I.:</strong> {{ student.cui }}</p>
        <p><strong>Nombre completo:</strong> {{ student.full_name }}</p>
        <p><strong>Email:</strong> {{ student.email }}</p>
      </div>

      <div class="section-title">
        ASIGNATURAS MATRICULADAS
      </div>

      <table>
        <thead>
          <tr>
            <th>N°</th>
            <th>Código</th>
            <th>Curso</th>
            <th>Año</th>
            <th>Grupo</th>
            <th>Laboratorio</th>
            <th>Docente</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(item,index) in enrollments"
            :key="item.id"
          >
            <td>{{ index + 1 }}</td>

            <td>{{ item.workload.course.code }}</td>

            <td>
              <strong>
                {{ item.workload.course.name }}
              </strong>
              <br>
              ({{ item.workload.course.acronym }})
            </td>

            <td>
              {{ item.workload.course.year_display }}
            </td>

            <td>
              {{ item.workload.group }}
            </td>

            <td>
              {{ item.workload.laboratory }}
            </td>

            <td>
              {{ item.workload.teacher.full_name }}
            </td>

          </tr>
        </tbody>
      </table>

      <p class="total">
        Total de cursos matriculados:
        {{ enrollments.length }}
      </p>

    </div>

  </div>
</template>
<style scoped>

.container{
  max-width:1000px;
  margin:auto;
  padding:20px;
  font-family:Arial, Helvetica, sans-serif;
}

h1{
  text-align:center;
  color:#1f4e79;
  margin-bottom:5px;
}

h2{
  text-align:center;
  margin-top:0;
}

.fecha{
  text-align:center;
  color:gray;
}

.section-title{
  background:#eeeeee;
  padding:12px;
  margin-top:20px;
  font-weight:bold;
  border-left:5px solid #1f4e79;
}

.student-info{
  padding:10px;
}

table{
  width:100%;
  border-collapse:collapse;
  margin-top:10px;
}

th,
td{
  border:1px solid #ccc;
  padding:10px;
}

th{
  background:#f5f5f5;
}

.total{
  margin-top:20px;
  font-size:18px;
  font-weight:bold;
}

</style>